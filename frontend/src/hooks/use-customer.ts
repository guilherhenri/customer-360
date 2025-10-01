import { useCallback, useEffect, useState } from 'react'
import { getCustomerProfileById } from '../services/customer-api'
import type { UnifiedCustomer } from '../types/customer'
import type { RecommendationResponse } from '../types/recommendation'
import { getRecommendations } from '../services/recommendation-api'
import { useParams } from 'react-router-dom'

export const useCustomer = () => {
  const { id } = useParams<{ id: string }>()

  const [customer, setCustomer] = useState<UnifiedCustomer | null>(null)
  const [recommendations, setRecommendations] =
    useState<RecommendationResponse | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const fetchCustomer = useCallback(async () => {
    if (!id || id.trim() === '') {
      setError('O ID do cliente não pode ser vazio.')
      setCustomer(null)

      return
    }

    setIsLoading(true)
    setError(null)
    setCustomer(null)
    setRecommendations(null)

    try {
      const [customerData, recommendationData] = await Promise.all([
        getCustomerProfileById(id),
        getRecommendations(id),
      ])

      setCustomer(customerData)
      setRecommendations(recommendationData)
    } catch (err: any) {
      if (err.response && err.response.status === 404) {
        setError('Cliente não encontrado. Verifique o ID.')
      } else {
        setError('Ocorreu um erro ao buscar os dados do cliente.')
      }

      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchCustomer()
  }, [fetchCustomer])

  return {
    customer,
    recommendations,
    isLoading,
    error,
    fetchCustomer,
  }
}
