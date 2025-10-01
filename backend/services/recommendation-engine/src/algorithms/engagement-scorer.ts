import { UnifiedCustomer } from '../../../../shared/types/customer.js'

export interface EngagementBreakdown {
  totalScore: number
  details: {
    multiBrandBonus: number
    purchaseFrequency: number
    categoryDiversity: number
    premiumEngagement: number
    channelActivity: number
    recency: number
  }
  level: 'Iniciante' | 'Engajado' | 'Fidelizado' | 'Embaixador'
  recommendations: string[]
}

const calculateRecencyScore = (customer: UnifiedCustomer): number => {
  const now = new Date()
  const updatedAt = new Date(customer.updated_at)
  const daysSinceUpdate = Math.floor(
    (now.getTime() - updatedAt.getTime()) / (1000 * 60 * 60 * 24),
  )

  if (daysSinceUpdate <= 7) return 20
  if (daysSinceUpdate <= 30) return 15
  if (daysSinceUpdate <= 60) return 10
  if (daysSinceUpdate <= 90) return 5

  return 0
}

const getCategoryDiversityScore = (customer: UnifiedCustomer): number => {
  const categories = new Set<string>()

  Object.values(customer.profiles).forEach((profile) => {
    if (profile?.favoriteCategory) {
      categories.add(profile.favoriteCategory.toLowerCase())
    }

    profile?.purchaseHistory?.forEach((item) => {
      const itemLower = item.toLowerCase()
      if (itemLower.includes('perfume') || itemLower.includes('colônia'))
        categories.add('perfumaria')
      if (
        itemLower.includes('batom') ||
        itemLower.includes('base') ||
        itemLower.includes('sombra')
      )
        categories.add('maquiagem')
      if (itemLower.includes('shampoo') || itemLower.includes('cabelo'))
        categories.add('cabelos')
      if (itemLower.includes('hidratante') || itemLower.includes('sérum'))
        categories.add('skincare')
    })
  })

  const uniqueCategories = categories.size

  if (uniqueCategories >= 4) return 15
  if (uniqueCategories === 3) return 10
  if (uniqueCategories === 2) return 5

  return 0
}

const getPurchaseFrequencyScore = (customer: UnifiedCustomer): number => {
  let totalPurchases = 0

  Object.values(customer.profiles).forEach((profile) => {
    if (profile?.purchaseHistory) {
      totalPurchases += profile.purchaseHistory.length
    }
  })

  if (totalPurchases >= 10) return 20
  if (totalPurchases >= 6) return 15
  if (totalPurchases >= 3) return 10
  if (totalPurchases >= 1) return 5
  return 0
}

const getPremiumEngagementScore = (customer: UnifiedCustomer): number => {
  let score = 0
  const profiles = Object.values(customer.profiles)

  profiles.forEach((profile) => {
    const ticket = profile?.averageTicket || 0
    if (ticket >= 300) score += 15
    else if (ticket >= 200) score += 10
    else if (ticket >= 100) score += 5
  })

  if (customer.profiles.oui?.membershipLevel === 'premium') {
    score += 10
  }

  return Math.min(score, 20)
}

const getChannelActivityScore = (customer: UnifiedCustomer): number => {
  let score = 0

  if (customer.profiles.boticario?.lastPurchaseChannel) {
    score += 8
  }

  if (customer.profiles.qdb?.storeId) {
    score += 8
  }

  if (customer.profiles.eudora?.consultantCode) {
    score += 8
  }

  if (customer.profiles.oui?.ouiId) {
    score += 6
  }

  return Math.min(score, 15)
}

const getMultiBrandBonus = (customer: UnifiedCustomer): number => {
  const brandCount = Object.keys(customer.profiles).length

  if (brandCount === 4) return 30
  if (brandCount === 3) return 20
  if (brandCount === 2) return 10

  return 0
}

const getEngagementLevel = (score: number): EngagementBreakdown['level'] => {
  if (score >= 80) return 'Embaixador'
  if (score >= 60) return 'Fidelizado'
  if (score >= 30) return 'Engajado'

  return 'Iniciante'
}

const getRecommendations = (
  breakdown: EngagementBreakdown['details'],
): string[] => {
  const recommendations: string[] = []

  if (breakdown.multiBrandBonus < 20) {
    recommendations.push(
      'Explore outras marcas do grupo para desbloquear benefícios exclusivos',
    )
  }

  if (breakdown.purchaseFrequency < 15) {
    recommendations.push(
      'Aumente a frequência de compras para acumular mais vantagens',
    )
  }

  if (breakdown.categoryDiversity < 10) {
    recommendations.push(
      'Diversifique suas compras em diferentes categorias para descobrir novos produtos',
    )
  }

  if (breakdown.premiumEngagement < 15) {
    recommendations.push(
      'Considere produtos premium para uma experiência elevada',
    )
  }

  if (breakdown.recency < 10) {
    recommendations.push(
      'Há novidades esperando por você! Visite nossas lojas ou apps recentemente',
    )
  }

  if (breakdown.channelActivity < 12) {
    recommendations.push(
      'Conecte-se em mais canais: app, loja física ou consultora para experiência completa',
    )
  }

  return recommendations.slice(0, 3)
}

export const calculateDetailedEngagement = (
  customer: UnifiedCustomer,
): EngagementBreakdown => {
  const details = {
    multiBrandBonus: getMultiBrandBonus(customer),
    purchaseFrequency: getPurchaseFrequencyScore(customer),
    categoryDiversity: getCategoryDiversityScore(customer),
    premiumEngagement: getPremiumEngagementScore(customer),
    channelActivity: getChannelActivityScore(customer),
    recency: calculateRecencyScore(customer),
  }

  const totalScore = Math.min(
    details.multiBrandBonus +
      details.purchaseFrequency +
      details.categoryDiversity +
      details.premiumEngagement +
      details.channelActivity +
      details.recency,
    100,
  )

  const level = getEngagementLevel(totalScore)
  const recommendations = getRecommendations(details)

  return {
    totalScore,
    details,
    level,
    recommendations,
  }
}
