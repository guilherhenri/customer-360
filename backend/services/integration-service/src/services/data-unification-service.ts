import { EudoraAdapter } from 'adapters/eudora-adapter.js'
import { BoticarioAdapter } from '../adapters/boticario-adapter.js'
import { QDBAdapter } from '../adapters/qdb-adapter.js'
import { OUIAdapter } from 'adapters/oui-adapter.js'

const adapters = [
  new BoticarioAdapter(),
  new QDBAdapter(),
  new EudoraAdapter(),
  new OUIAdapter(),
]

export const getAggregatedCustomerData = async (email: string) => {
  const selectAdapters = () => {
    let selected = adapters.filter(() => Math.random() < 0.5)

    if (selected.length === 0) {
      const randomIndex = Math.floor(Math.random() * adapters.length)
      selected = [adapters[randomIndex]]
    }

    return selected
  }

  const selectedAdapters = selectAdapters()

  const customerDataPromises = selectedAdapters.map(async (adapter) => {
    const rawData = await adapter.fetchCustomerData({ email })

    if (rawData) {
      return adapter.transformToUnified(rawData)
    }

    return null
  })

  const partialProfiles = await Promise.all(customerDataPromises)

  return partialProfiles.filter((profile) => profile !== null)
}
