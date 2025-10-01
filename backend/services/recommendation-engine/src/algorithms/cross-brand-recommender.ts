import { UnifiedCustomer } from '../../../../shared/types/customer.js'

export interface Recommendation {
  targetBrand: string
  productSuggestion: string
  reasoning: string
  priority?: 'high' | 'medium' | 'low'
  category?: string
}

interface CustomerBehavior {
  hasFragranceHistory: boolean
  hasMakeupHistory: boolean
  hasSkincareHistory: boolean
  hasHaircareHistory: boolean
  isMultiBrandUser: boolean
  isPremiumBuyer: boolean
  averageTicket: number
}

const analyzeBehavior = (customer: UnifiedCustomer): CustomerBehavior => {
  const profiles = Object.values(customer.profiles)

  return {
    hasFragranceHistory: profiles.some((p) =>
      p?.purchaseHistory?.some(
        (h) =>
          h.toLowerCase().includes('perfume') ||
          h.toLowerCase().includes('colônia') ||
          h.toLowerCase().includes('fragrância'),
      ),
    ),
    hasMakeupHistory: profiles.some(
      (p) =>
        p?.favoriteCategory?.toLowerCase().includes('maquiagem') ||
        p?.purchaseHistory?.some(
          (h) =>
            h.toLowerCase().includes('batom') ||
            h.toLowerCase().includes('base') ||
            h.toLowerCase().includes('sombra'),
        ),
    ),
    hasSkincareHistory: profiles.some(
      (p) =>
        p?.favoriteCategory?.toLowerCase().includes('skincare') ||
        p?.favoriteCategory?.toLowerCase().includes('pele'),
    ),
    hasHaircareHistory: profiles.some((p) =>
      p?.purchaseHistory?.some(
        (h) =>
          h.toLowerCase().includes('shampoo') ||
          h.toLowerCase().includes('cabelo') ||
          h.toLowerCase().includes('condicionador'),
      ),
    ),
    isMultiBrandUser: Object.keys(customer.profiles).length > 1,
    isPremiumBuyer: profiles.some(
      (p) => p?.averageTicket && p.averageTicket > 150,
    ),
    averageTicket:
      profiles.reduce((sum, p) => sum + (p?.averageTicket || 0), 0) /
      profiles.length,
  }
}

export const generateCrossBrandRecommendations = (
  customer: UnifiedCustomer,
): Recommendation[] => {
  const recommendations: Recommendation[] = []
  const behavior = analyzeBehavior(customer)
  const { profiles } = customer

  if (profiles.boticario && !profiles.qdb) {
    if (behavior.hasFragranceHistory) {
      recommendations.push({
        targetBrand: 'Quem Disse, Berenice?',
        productSuggestion: 'Paleta de Sombras Camaleoa',
        reasoning:
          'Clientes de perfumaria do Boticário têm 68% mais propensão a explorar maquiagem autoral e versátil em QDB.',
        priority: 'high',
        category: 'maquiagem',
      })
    }

    if (!behavior.hasHaircareHistory) {
      recommendations.push({
        targetBrand: 'Eudora',
        productSuggestion:
          'Kit Siàge Pro Cronology (shampoo + condicionador + leave-in)',
        reasoning:
          'Complete seu ritual de beleza com tratamento capilar profissional que complementa seus cuidados pessoais.',
        priority: 'medium',
        category: 'cabelos',
      })
    }
  }

  if (profiles.eudora) {
    if (behavior.hasHaircareHistory && !profiles.boticario) {
      recommendations.push({
        targetBrand: 'O Boticário',
        productSuggestion: 'Lily Eau de Parfum ou Malbec Exclusive',
        reasoning:
          'Consumidores da linha Siàge buscam fragrâncias sofisticadas que complementem seu cuidado pessoal premium.',
        priority: 'high',
        category: 'perfumaria',
      })
    }

    if (
      profiles.eudora?.favoriteCategory?.toLowerCase().includes('perfum') &&
      !profiles.qdb
    ) {
      recommendations.push({
        targetBrand: 'Quem Disse, Berenice?',
        productSuggestion: 'Máscara de Cílios 4D + Batom Líquido',
        reasoning:
          'Seu perfil refinado indica interesse por maquiagem de alta performance com efeitos profissionais.',
        priority: 'medium',
        category: 'maquiagem',
      })
    }
  }

  if (profiles.qdb) {
    if (!behavior.hasSkincareHistory) {
      recommendations.push({
        targetBrand: 'O Boticário',
        productSuggestion: 'Linha Nativa SPA ou The Body Collection',
        reasoning:
          'A base perfeita começa com skincare: 89% das usuárias de QDB melhoram a durabilidade da make com prep adequado.',
        priority: 'high',
        category: 'skincare',
      })
    }

    if (!profiles.eudora && behavior.hasMakeupHistory) {
      recommendations.push({
        targetBrand: 'Eudora',
        productSuggestion: 'Base Glam Skin Protect FPS 40 + Pó Translúcido',
        reasoning:
          'Aperfeiçoe suas técnicas de maquiagem com produtos de base e acabamento profissional da Eudora.',
        priority: 'medium',
        category: 'maquiagem',
      })
    }
  }

  if (profiles.oui) {
    if (!profiles.qdb) {
      recommendations.push({
        targetBrand: 'Quem Disse, Berenice?',
        productSuggestion: 'Kit de Pincéis Tudão + Iluminador',
        reasoning:
          'Seu estilo contemporâneo combina perfeitamente com as inovações e versatilidade das ferramentas QDB.',
        priority: 'medium',
        category: 'acessórios',
      })
    }

    if (behavior.isPremiumBuyer && !profiles.boticario) {
      recommendations.push({
        targetBrand: 'O Boticário',
        productSuggestion: 'Egeo Dolce ou Coffee Collection Premium',
        reasoning:
          'Fragrâncias premium para quem aprecia produtos diferenciados e experiências sensoriais únicas.',
        priority: 'high',
        category: 'perfumaria',
      })
    }
  }

  if (behavior.isMultiBrandUser) {
    recommendations.push({
      targetBrand: 'O Boticário',
      productSuggestion: 'Linha Botik Pro-Age ou Botik Vitamina C',
      reasoning:
        'Como cliente fiel a múltiplas marcas do grupo, você é ideal para conhecer nossa linha científica de skincare premium.',
      priority: 'high',
      category: 'skincare',
    })

    if (!profiles.eudora && behavior.isPremiumBuyer) {
      recommendations.push({
        targetBrand: 'Eudora',
        productSuggestion: 'Linha Niina Secrets (colaboração exclusiva)',
        reasoning:
          'Produtos autorais desenvolvidos com influencer para clientes que buscam exclusividade e tendências.',
        priority: 'medium',
        category: 'maquiagem',
      })
    }
  }

  if (behavior.averageTicket > 200 && !profiles.eudora) {
    recommendations.push({
      targetBrand: 'Eudora',
      productSuggestion: 'Cronograma Capilar Completo Siàge',
      reasoning:
        'Investimento inteligente em tratamento profissional: resultados visíveis em 3 semanas com economia vs salão.',
      priority: 'high',
      category: 'cabelos',
    })
  }

  if (!behavior.hasFragranceHistory) {
    const targetBrand = profiles.qdb
      ? 'O Boticário'
      : profiles.eudora
      ? 'O Boticário'
      : 'Eudora'
    recommendations.push({
      targetBrand,
      productSuggestion:
        targetBrand === 'Eudora'
          ? 'Eau de Parfum Instance'
          : 'Mini Perfumes Coleção Presente',
      reasoning:
        'Complete sua experiência sensorial: fragrâncias marcantes que combinam com sua personalidade.',
      priority: 'low',
      category: 'perfumaria',
    })
  }

  const prioritized = recommendations
    .sort((a, b) => {
      const priorityWeight = { high: 3, medium: 2, low: 1 }
      return (
        priorityWeight[b.priority || 'low'] -
          priorityWeight[a.priority || 'low'] || Math.random() - 0.5
      )
    })
    .slice(0, Math.floor(Math.random() * 3) + 4)

  return prioritized
}
