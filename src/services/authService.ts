import {
  CognitoUserPool,
  CognitoUser,
  AuthenticationDetails,
  CognitoUserSession,
  CognitoRefreshToken,
} from 'amazon-cognito-identity-js';

interface LoginCredentials {
  email: string;
  password: string;
}

interface User {
  userId: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: 'root_admin' | 'admin' | 'agent';
}

interface LoginResult {
  user: User;
  requiresPasswordChange?: boolean;
  requiresMFA?: boolean;
  cognitoUser?: CognitoUser;
}

const poolData = {
  UserPoolId: import.meta.env.VITE_USER_POOL_ID,
  ClientId: import.meta.env.VITE_USER_POOL_CLIENT_ID,
};

const userPool = new CognitoUserPool(poolData);

class AuthService {
  private currentUser: User | null = null;

  async login(credentials: LoginCredentials): Promise<LoginResult> {
    return new Promise((resolve, reject) => {
      const authenticationDetails = new AuthenticationDetails({
        Username: credentials.email,
        Password: credentials.password,
      });

      const cognitoUser = new CognitoUser({
        Username: credentials.email,
        Pool: userPool,
      });

      cognitoUser.authenticateUser(authenticationDetails, {
        onSuccess: (session: CognitoUserSession) => {
          this.handleSuccessfulAuth(session);
          
          const user = this.getUserFromSession(session);
          this.currentUser = user;
          
          resolve({ user });
        },
        onFailure: (err) => {
          reject(new Error(err.message || 'Authentication failed'));
        },
        newPasswordRequired: (userAttributes) => {
          resolve({
            user: this.createUserFromAttributes(userAttributes),
            requiresPasswordChange: true,
            cognitoUser,
          });
        },
        mfaRequired: () => {
          resolve({
            user: { userId: '', email: credentials.email, role: 'agent' },
            requiresMFA: true,
            cognitoUser,
          });
        },
      });
    });
  }

  async completeNewPassword(
    cognitoUser: CognitoUser,
    newPassword: string
  ): Promise<User> {
    return new Promise((resolve, reject) => {
      cognitoUser.completeNewPasswordChallenge(
        newPassword,
        {},
        {
          onSuccess: (session: CognitoUserSession) => {
            this.handleSuccessfulAuth(session);
            const user = this.getUserFromSession(session);
            this.currentUser = user;
            resolve(user);
          },
          onFailure: (err) => {
            reject(new Error(err.message || 'Password change failed'));
          },
        }
      );
    });
  }

  async verifyMFA(cognitoUser: CognitoUser, code: string): Promise<User> {
    return new Promise((resolve, reject) => {
      cognitoUser.sendMFACode(
        code,
        {
          onSuccess: (session: CognitoUserSession) => {
            this.handleSuccessfulAuth(session);
            const user = this.getUserFromSession(session);
            this.currentUser = user;
            resolve(user);
          },
          onFailure: (err) => {
            reject(new Error(err.message || 'MFA verification failed'));
          },
        },
        'SOFTWARE_TOKEN_MFA'
      );
    });
  }

  async refreshSession(): Promise<void> {
    const cognitoUser = userPool.getCurrentUser();

    if (!cognitoUser) {
      throw new Error('No user session');
    }

    return new Promise((resolve, reject) => {
      cognitoUser.getSession((err: Error | null, session: CognitoUserSession | null) => {
        if (err || !session) {
          reject(err || new Error('Session invalid'));
          return;
        }

        if (!session.isValid()) {
          const refreshToken = session.getRefreshToken();
          
          cognitoUser.refreshSession(refreshToken, (err, newSession) => {
            if (err) {
              reject(err);
            } else {
              this.handleSuccessfulAuth(newSession);
              resolve();
            }
          });
        } else {
          resolve();
        }
      });
    });
  }

  logout(): void {
    const cognitoUser = userPool.getCurrentUser();
    if (cognitoUser) {
      cognitoUser.signOut();
    }
    
    localStorage.removeItem('accessToken');
    localStorage.removeItem('idToken');
    localStorage.removeItem('refreshToken');
    this.currentUser = null;
  }

  getAccessToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  getIdToken(): string | null {
    return localStorage.getItem('idToken');
  }

  getCurrentUser(): User | null {
    if (this.currentUser) {
      return this.currentUser;
    }

    const idToken = this.getIdToken();
    if (!idToken) {
      return null;
    }

    try {
      const payload = JSON.parse(atob(idToken.split('.')[1]));
      this.currentUser = {
        userId: payload.sub,
        email: payload.email,
        firstName: payload.given_name,
        lastName: payload.family_name,
        role: payload['custom:role'],
      };
      return this.currentUser;
    } catch (error) {
      return null;
    }
  }

  isAuthenticated(): boolean {
    const token = this.getAccessToken();
    if (!token) return false;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp * 1000 > Date.now();
    } catch {
      return false;
    }
  }

  hasRole(roles: string[]): boolean {
    const user = this.getCurrentUser();
    return user ? roles.includes(user.role) : false;
  }

  private handleSuccessfulAuth(session: CognitoUserSession): void {
    const accessToken = session.getAccessToken().getJwtToken();
    const idToken = session.getIdToken().getJwtToken();
    const refreshToken = session.getRefreshToken().getToken();

    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('idToken', idToken);
    localStorage.setItem('refreshToken', refreshToken);
  }

  private getUserFromSession(session: CognitoUserSession): User {
    const idToken = session.getIdToken();
    const payload = idToken.payload;

    return {
      userId: payload.sub,
      email: payload.email,
      firstName: payload.given_name,
      lastName: payload.family_name,
      role: payload['custom:role'],
    };
  }

  private createUserFromAttributes(attributes: any): User {
    return {
      userId: attributes.sub || '',
      email: attributes.email || '',
      firstName: attributes.given_name,
      lastName: attributes.family_name,
      role: attributes['custom:role'] || 'agent',
    };
  }
}

export const authService = new AuthService();
export type { LoginCredentials, User, LoginResult };