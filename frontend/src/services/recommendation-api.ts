import type { RecommendationResponse } from '../types/recommendation.js'
import { httpClient } from './http-client.js'

const RECOMMENDATION_API_URL = 'http://localhost:3003/api'

export const getRecommendations = async (
  customerId: string,
): Promise<RecommendationResponse> => {
  const response = await httpClient.get(
    `${RECOMMENDATION_API_URL}/recommendations/customer/${customerId}`,
  )

  return response.data
}
