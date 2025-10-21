import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authService, User, LoginCredentials } from '../services/authService';
import { CognitoUser } from 'amazon-cognito-identity-js';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (credentials: LoginCredentials) => Promise<LoginResult>;
  logout: () => void;
  completeNewPassword: (cognitoUser: CognitoUser, newPassword: string) => Promise<void>;
  verifyMFA: (cognitoUser: CognitoUser, code: string) => Promise<void>;
  isAuthenticated: boolean;
  hasRole: (roles: string[]) => boolean;
}

interface LoginResult {
  success: boolean;
  requiresPasswordChange?: boolean;
  requiresMFA?: boolean;
  cognitoUser?: CognitoUser;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const currentUser = authService.getCurrentUser();
    if (currentUser && authService.isAuthenticated()) {
      setUser(currentUser);
    }
    setLoading(false);
  }, []);

  const login = async (credentials: LoginCredentials): Promise<LoginResult> => {
    try {
      const result = await authService.login(credentials);

      if (result.requiresPasswordChange) {
        return {
          success: false,
          requiresPasswordChange: true,
          cognitoUser: result.cognitoUser,
        };
      }

      if (result.requiresMFA) {
        return {
          success: false,
          requiresMFA: true,
          cognitoUser: result.cognitoUser,
        };
      }

      setUser(result.user);
      return { success: true };
    } catch (error: any) {
      throw new Error(error.message || 'Login failed');
    }
  };

  const completeNewPassword = async (cognitoUser: CognitoUser, newPassword: string) => {
    const user = await authService.completeNewPassword(cognitoUser, newPassword);
    setUser(user);
  };

  const verifyMFA = async (cognitoUser: CognitoUser, code: string) => {
    const user = await authService.verifyMFA(cognitoUser, code);
    setUser(user);
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const hasRole = (roles: string[]): boolean => {
    return user ? roles.includes(user.role) : false;
  };

  const value: AuthContextType = {
    user,
    loading,
    login,
    logout,
    completeNewPassword,
    verifyMFA,
    isAuthenticated: authService.isAuthenticated(),
    hasRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};