export interface Recommendation {
  targetBrand: string
  productSuggestion: string
  reasoning: string
}

export interface RecommendationResponse {
  customerId: string
  customerName: string
  engagement: {
    score: number
    level: 'Iniciante' | 'Engajado' | 'Fidelizado' | 'Embaixador'
    recommendations: string[]
  }
  recommendations: Recommendation[]
}
