import { apiService } from './api';

export interface Transaction {
  transactionId: string;
  clientId: string;
  accountId: string;
  transactionType: 'Deposit' | 'Withdrawal';
  amount: number;
  transactionDate: string;
  status: 'Completed' | 'Pending' | 'Failed';
  createdAt: string;
}

export interface TransactionQueryParams {
  clientId?: string;
  accountId?: string;
  page?: number;
  limit?: number;
  startDate?: string;
  endDate?: string;
  status?: 'Completed' | 'Pending' | 'Failed';
}

export interface TransactionListResponse {
  transactions: Transaction[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
  };
}

class TransactionService {
  private readonly basePath = '/api/transactions';

  async getTransactions(params?: TransactionQueryParams): Promise<TransactionListResponse> {
    return await apiService.get<TransactionListResponse>(this.basePath, { params });
  }

  async getTransactionById(transactionId: string): Promise<Transaction> {
    const response = await apiService.get<{ transaction: Transaction }>(
      `${this.basePath}/${transactionId}`
    );
    return response.transaction;
  }

  async getClientTransactions(
    clientId: string,
    params?: Omit<TransactionQueryParams, 'clientId'>
  ): Promise<TransactionListResponse> {
    return await apiService.get<TransactionListResponse>(
      `${this.basePath}?clientId=${clientId}`,
      { params }
    );
  }

  async exportTransactions(
    clientId: string,
    format: 'csv' | 'json' = 'csv',
    params?: { startDate?: string; endDate?: string }
  ): Promise<Blob> {
    const response = await apiService.get(
      `${this.basePath}/export?clientId=${clientId}&format=${format}`,
      {
        params,
        responseType: 'blob',
      }
    );
    return response as unknown as Blob;
  }
}

export const transactionService = new TransactionService();