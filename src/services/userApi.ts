import apiClient from './apiClient'
import type { User, UserInput } from '@/types'

export const userApi = {
  getAll: () => apiClient.get<User[]>('/users'),

  getById: (userId: string) => apiClient.get<User>(`/users/${userId}`),

  create: (user: UserInput) => apiClient.post<User>('/users', user),

  update: (userId: string, user: UserInput) => apiClient.put<User>(`/users/${userId}`, user),

  delete: (userId: string) => apiClient.delete(`/users/${userId}`),
}
