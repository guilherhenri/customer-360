import { faker } from '@faker-js/faker'
import { BrandDataAdapter } from '../../../../shared/types/brand-data-adapter.js'
import {
  QDBProfile,
  UnifiedCustomer,
} from '../../../../shared/types/customer.js'

export class QDBAdapter implements BrandDataAdapter {
  public readonly brandName = 'qdb'

  async fetchCustomerData(identifier: { email: string }): Promise<any | null> {
    console.log(`[QDBAdapter] Fetching data for ${identifier.email}`)

    if (!identifier.email) return null

    const categories = [
      'Maquiagem Boca',
      'Maquiagem Olhos',
      'Maquiagem Rosto',
      'Esmaltes',
      'Acessórios de Maquiagem',
      'Cuidados com a Pele',
    ]
    const storeStates = ['SP', 'RJ', 'MG', 'RS', 'PR', 'BA', 'PE', 'CE']
    const randomState = faker.helpers.arrayElement(storeStates)
    const storeNumber = faker.string.numeric({ length: 2 })

    return {
      memberId: faker.number.int({ min: 1000, max: 999999 }),
      name: faker.person.fullName(),
      preferredStore: `QDB-${randomState}-${storeNumber}`,
      topCategory: faker.helpers.arrayElement(categories),
      purchaseHistory: Array.from(
        { length: faker.number.int({ min: 0, max: 5 }) },
        () =>
          `order-${faker.string.alphanumeric(8)}-${faker.date
            .past()
            .toISOString()}`,
      ),
      averageTicket: faker.number.float({ min: 50, max: 300 }),
    }
  }

  transformToUnified(rawData: any): Partial<UnifiedCustomer> {
    const profile: QDBProfile = {
      qdbMemberId: rawData.memberId,
      storeId: rawData.preferredStore,
      favoriteCategory: rawData.topCategory,
      purchaseHistory: rawData.purchaseHistory,
      averageTicket: rawData.averageTicket,
    }

    return {
      id: `qdb-${rawData.memberId}`,
      email: faker.internet.email({ firstName: rawData.name.split(' ')[0] }),
      name: rawData.name,
      profiles: { qdb: profile },
      created_at: faker.date.past().toISOString(),
      updated_at: new Date().toISOString(),
    }
  }
}
