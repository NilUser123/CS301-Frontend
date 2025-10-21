import { apiService } from './api';

export interface Account {
  accountId: string;
  clientId: string;
  accountType: 'Savings' | 'Checking' | 'Business';
  accountStatus: 'Active' | 'Inactive' | 'Pending';
  openingDate: string;
  initialDeposit: number;
  currentBalance: number;
  currency: string;
  branchId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateAccountInput {
  clientId: string;
  accountType: 'Savings' | 'Checking' | 'Business';
  initialDeposit: number;
  currency?: string;
  branchId?: string;
}

class AccountService {
  private readonly basePath = '/api/accounts';

  async createAccount(data: CreateAccountInput): Promise<Account> {
    const response = await apiService.post<{ account: Account }>(this.basePath, data);
    return response.account;
  }

  async getAccountsByClient(clientId: string): Promise<Account[]> {
    const response = await apiService.get<{ accounts: Account[] }>(
      `${this.basePath}?clientId=${clientId}`
    );
    return response.accounts;
  }

  async getAccountById(accountId: string): Promise<Account> {
    const response = await apiService.get<{ account: Account }>(`${this.basePath}/${accountId}`);
    return response.account;
  }

  async deleteAccount(accountId: string): Promise<void> {
    await apiService.delete(`${this.basePath}/${accountId}`);
  }
}

export const accountService = new AccountService();