import axios from 'axios'
import { UnifiedCustomer } from '../../../../shared/types/customer.js'
import { calculateDetailedEngagement } from '../algorithms/engagement-scorer.js'
import { generateCrossBrandRecommendations } from '../algorithms/cross-brand-recommender.js'

const CUSTOMER_PROFILE_SERVICE_URL = 'http://localhost:3001'

export const getRecommendationsForCustomer = async (customerId: string) => {
  try {
    const response = await axios.get<UnifiedCustomer>(
      `${CUSTOMER_PROFILE_SERVICE_URL}/api/customers/${customerId}/profile`,
    )

    const customer = response.data

    const {
      totalScore,
      level,
      recommendations: engagementRecommendations,
    } = calculateDetailedEngagement(customer)
    const recommendations = generateCrossBrandRecommendations(customer)

    return {
      customerId: customer.id,
      customerName: customer.name,
      engagement: {
        score: totalScore,
        level,
        recommendations: engagementRecommendations,
      },
      recommendations,
    }
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      throw new Error('CustomerNotFound')
    }

    console.error('Failed to generate recommendations:', error)

    throw new Error('Failed to process recommendations')
  }
}
