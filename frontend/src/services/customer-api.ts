import type { UnifiedCustomer } from '../types/customer.js'
import { httpClient } from './http-client.js'

export const getCustomerProfileById = async (
  id: string,
): Promise<UnifiedCustomer> => {
  const response = await httpClient.get(`/customers/${id}/profile`)

  return response.data
}

export const unifyCustomer = async (email: string): Promise<void> => {
  await httpClient.post(`/customers/unify`, {
    email,
  })
}

export const getAllCustomers = async (
  page: number = 1,
  limit: number = 10,
): Promise<{
  data: UnifiedCustomer[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}> => {
  const response = await httpClient.get('/customers', {
    params: {
      page,
      limit,
    },
  })

  return response.data
}
