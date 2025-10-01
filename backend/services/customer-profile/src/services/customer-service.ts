import axios from 'axios'
import { UnifiedCustomer } from '../../../../shared/types/customer.js'
import { customerRepository } from 'repositories/customer-repository.js'

const INTEGRATION_SERVICE_URL = 'http://localhost:3002'

export const unifyCustomerProfile = async (
  email: string,
): Promise<UnifiedCustomer | null> => {
  const existingCustomer = await customerRepository.findByEmail(email)

  if (existingCustomer) {
    return existingCustomer
  }

  try {
    const response = await axios.get(
      `${INTEGRATION_SERVICE_URL}/api/integrations/customer-data`,
      {
        params: { email },
      },
    )

    const partialProfiles: Partial<UnifiedCustomer>[] = response.data

    if (!partialProfiles || partialProfiles.length === 0) {
      return null
    }

    const unifiedProfileData = partialProfiles.reduce(
      (acc, partial) => ({
        ...acc,
        ...partial,
        profiles: { ...acc.profiles, ...partial.profiles },
      }),
      {} as Partial<UnifiedCustomer>,
    )

    const newCustomer = await customerRepository.create({
      email,
      name: unifiedProfileData.name!,
      cpf: unifiedProfileData.cpf,
      profiles: unifiedProfileData.profiles!,
    })

    return newCustomer
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null
    }

    throw new Error('Fail to unify profile.')
  }
}

export const findCustomerById = async (
  id: string,
): Promise<UnifiedCustomer | null> => {
  return customerRepository.findById(id)
}

export const findAllCustomers = async (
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
  return customerRepository.findAll(page, limit)
}
