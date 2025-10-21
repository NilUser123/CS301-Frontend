import { apiService } from './api';

export interface Client {
  clientId: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Non-binary' | 'Prefer not to say';
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  verificationStatus: 'pending' | 'verified' | 'rejected';
  verifiedBy?: string;
  verifiedAt?: string;
  agentId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateClientInput {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Non-binary' | 'Prefer not to say';
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
}

export interface UpdateClientInput extends Partial<CreateClientInput> {}

export interface ClientListResponse {
  clients: Client[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
  };
}

export interface ClientQueryParams {
  page?: number;
  limit?: number;
  search?: string;
}

class ClientService {
  private readonly basePath = '/api/clients';

  async createClient(data: CreateClientInput): Promise<Client> {
    const response = await apiService.post<{ client: Client }>(this.basePath, data);
    return response.client;
  }

  async getClients(params?: ClientQueryParams): Promise<ClientListResponse> {
    return await apiService.get<ClientListResponse>(this.basePath, { params });
  }

  async getClientById(clientId: string): Promise<Client> {
    const response = await apiService.get<{ client: Client }>(`${this.basePath}/${clientId}`);
    return response.client;
  }

  async updateClient(clientId: string, data: UpdateClientInput): Promise<Client> {
    const response = await apiService.put<{ client: Client }>(
      `${this.basePath}/${clientId}`,
      data
    );
    return response.client;
  }

  async deleteClient(clientId: string): Promise<void> {
    await apiService.delete(`${this.basePath}/${clientId}`);
  }

  async verifyClient(clientId: string): Promise<Client> {
    const response = await apiService.post<{ client: Client }>(
      `${this.basePath}/${clientId}/verify`
    );
    return response.client;
  }
}

export const clientService = new ClientService();