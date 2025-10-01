import { faker } from '@faker-js/faker'
import { BrandDataAdapter } from '../../../../shared/types/brand-data-adapter.js'
import {
  EudoraProfile,
  UnifiedCustomer,
} from '../../../../shared/types/customer.js'

export class EudoraAdapter implements BrandDataAdapter {
  public readonly brandName = 'eudora'

  async fetchCustomerData(identifier: { email: string }): Promise<any | null> {
    console.log(`[EudoraAdapter] Fetching data for ${identifier.email}`)

    if (!identifier.email) return null

    const categories = [
      'Perfumaria',
      'Maquiagem',
      'Cuidados com a Pele',
      'Cabelos',
      'Corpo e Banho',
    ]
    const regionals = ['Sudeste', 'Nordeste', 'Sul', 'Centro-Oeste', 'Norte']

    return {
      consultantCode: `EUD-${faker.string.numeric(6)}`,
      representativeName: faker.person.fullName(),
      regional: faker.helpers.arrayElement(regionals),
      topCategory: faker.helpers.arrayElement(categories),
      purchaseHistory: Array.from(
        { length: faker.number.int({ min: 0, max: 5 }) },
        () =>
          `order-${faker.string.alphanumeric(8)}-${faker.date
            .past()
            .toISOString()}`,
      ),
      averageTicket: faker.number.float({ min: 80, max: 400 }),
    }
  }

  transformToUnified(rawData: any): Partial<UnifiedCustomer> {
    const profile: EudoraProfile = {
      consultantCode: rawData.consultantCode,
      representativeName: rawData.representativeName,
      regional: rawData.regional,
      favoriteCategory: rawData.topCategory,
      purchaseHistory: rawData.purchaseHistory,
      averageTicket: rawData.averageTicket,
    }

    return {
      id: rawData.consultantCode,
      email: faker.internet.email({
        firstName: rawData.representativeName.split(' ')[0],
      }),
      name: rawData.representativeName,
      profiles: { eudora: profile },
      created_at: faker.date.past().toISOString(),
      updated_at: new Date().toISOString(),
    }
  }
}
