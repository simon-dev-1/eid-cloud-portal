import { apiClient } from './api.client';

export const logout = (): Promise<void> => apiClient.post<void>('/api/v1/session/logout');
