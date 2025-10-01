import { faker } from '@faker-js/faker'
import { BrandDataAdapter } from '../../../../shared/types/brand-data-adapter.js'
import {
  BoticarioProfile,
  UnifiedCustomer,
} from '../../../../shared/types/customer.js'

export class BoticarioAdapter implements BrandDataAdapter {
  public readonly brandName = 'boticario'

  async fetchCustomerData(identifier: { email: string }): Promise<any | null> {
    console.log(`[BoticarioAdapter] Fetching data for ${identifier.email}`)

    if (!identifier.email) return null

    const categories = [
      'Perfumaria',
      'Maquiagem',
      'Cuidados com a Pele',
      'Cabelos',
      'Corpo e Banho',
      'Presentes',
    ]

    return {
      botiId: `boti-${faker.string.alphanumeric(10)}`,
      fullName: faker.person.fullName(),
      document: faker.helpers.replaceSymbols('###.###.###-##'),
      lastChannel: faker.helpers.arrayElement(['app', 'site']),
      topCategory: faker.helpers.arrayElement(categories),
      purchaseHistory: Array.from(
        { length: faker.number.int({ min: 0, max: 5 }) },
        () =>
          `order-${faker.string.alphanumeric(8)}-${faker.date
            .past()
            .toISOString()}`,
      ),
      averageTicket: faker.number.float({ min: 100, max: 500 }),
    }
  }

  transformToUnified(rawData: any): Partial<UnifiedCustomer> {
    const profile: BoticarioProfile = {
      botiId: rawData.botiId,
      fullName: rawData.fullName,
      cpf: rawData.document,
      lastPurchaseChannel: rawData.lastChannel,
      favoriteCategory: rawData.topCategory,
      purchaseHistory: rawData.purchaseHistory,
      averageTicket: rawData.averageTicket,
    }

    return {
      id: rawData.botiId,
      email: faker.internet.email({
        firstName: rawData.fullName.split(' ')[0],
      }),
      name: rawData.fullName,
      cpf: rawData.document,
      profiles: { boticario: profile },
      created_at: faker.date.past().toISOString(),
      updated_at: new Date().toISOString(),
    }
  }
}
