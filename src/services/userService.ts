import { apiService } from './api';

export interface User {
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'root_admin' | 'admin' | 'agent';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateUserInput {
  firstName: string;
  lastName: string;
  email: string;
  role: 'admin' | 'agent';
}

export interface UpdateUserInput {
  firstName?: string;
  lastName?: string;
  role?: 'admin' | 'agent';
}

export interface UserListResponse {
  users: User[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
  };
}

class UserService {
  private readonly basePath = '/api/users';

  async createUser(data: CreateUserInput): Promise<{ user: User; temporaryPassword: string }> {
    return await apiService.post<{ user: User; temporaryPassword: string }>(this.basePath, data);
  }

  async getUsers(params?: { page?: number; limit?: number }): Promise<UserListResponse> {
    return await apiService.get<UserListResponse>(this.basePath, { params });
  }

  async getUserById(userId: string): Promise<User> {
    const response = await apiService.get<{ user: User }>(`${this.basePath}/${userId}`);
    return response.user;
  }

  async updateUser(userId: string, data: UpdateUserInput): Promise<User> {
    const response = await apiService.put<{ user: User }>(`${this.basePath}/${userId}`, data);
    return response.user;
  }

  async disableUser(userId: string): Promise<void> {
    await apiService.patch(`${this.basePath}/${userId}/disable`);
  }
}

export const userService = new UserService();