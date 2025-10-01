import { faker } from '@faker-js/faker'
import { BrandDataAdapter } from '../../../../shared/types/brand-data-adapter.js'
import {
  OUIProfile,
  UnifiedCustomer,
} from '../../../../shared/types/customer.js'

export class OUIAdapter implements BrandDataAdapter {
  public readonly brandName = 'oui'

  async fetchCustomerData(identifier: { email: string }): Promise<any | null> {
    console.log(`[OUIAdapter] Fetching data for ${identifier.email}`)

    if (!identifier.email) return null

    const categories = ['Perfumaria', 'Cuidados com a Pele', 'Acessórios']

    return {
      ouiId: `OUI-${faker.string.alphanumeric(8)}`,
      membershipLevel: faker.helpers.arrayElement(['regular', 'premium']),
      topCategory: faker.helpers.arrayElement(categories),
      purchaseHistory: Array.from(
        { length: faker.number.int({ min: 0, max: 3 }) },
        () =>
          `order-${faker.string.alphanumeric(8)}-${faker.date
            .past()
            .toISOString()}`,
      ),
      averageTicket: faker.number.float({ min: 150, max: 600 }),
    }
  }

  transformToUnified(rawData: any): Partial<UnifiedCustomer> {
    const profile: OUIProfile = {
      ouiId: rawData.ouiId,
      membershipLevel: rawData.membershipLevel,
      favoriteCategory: rawData.topCategory,
      purchaseHistory: rawData.purchaseHistory,
      averageTicket: rawData.averageTicket,
    }

    return {
      id: rawData.ouiId,
      email: faker.internet.email(),
      name: faker.person.fullName(),
      profiles: { oui: profile },
      created_at: faker.date.past().toISOString(),
      updated_at: new Date().toISOString(),
    }
  }
}
