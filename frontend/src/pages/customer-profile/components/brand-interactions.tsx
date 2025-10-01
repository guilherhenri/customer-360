import type { UnifiedCustomer } from '../../../types/customer'

interface BrandInteractionsProps {
  customer: UnifiedCustomer
}

type BrandKey = 'boticario' | 'qdb' | 'eudora' | 'oui'

export function BrandInteractions({ customer }: BrandInteractionsProps) {
  const brandConfigs: Array<{
    key: BrandKey
    name: string
    color: string
    fields: Array<{ label: string; value: string | number | undefined }>
  }> = [
    {
      key: 'boticario',
      name: 'O Boticário',
      color: 'boticario',
      fields: [
        { label: 'ID Boti', value: customer.profiles.boticario?.botiId },
        {
          label: 'Último Canal',
          value: customer.profiles.boticario?.lastPurchaseChannel,
        },
        {
          label: 'Ticket Médio',
          value: customer.profiles.boticario?.averageTicket?.toLocaleString(
            'pt-BR',
            { style: 'currency', currency: 'BRL' },
          ),
        },
        {
          label: 'Categoria Favorita',
          value: customer.profiles.boticario?.favoriteCategory,
        },
        {
          label: 'Total de Compras',
          value: customer.profiles.boticario?.purchaseHistory?.length,
        },
      ],
    },
    {
      key: 'qdb',
      name: 'Quem Disse, Berenice?',
      color: 'qdb',
      fields: [
        { label: 'ID Membro', value: customer.profiles.qdb?.qdbMemberId },
        { label: 'ID Loja', value: customer.profiles.qdb?.storeId },
        {
          label: 'Ticket Médio',
          value: customer.profiles.qdb?.averageTicket?.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL',
          }),
        },
        {
          label: 'Categoria Favorita',
          value: customer.profiles.qdb?.favoriteCategory,
        },
        {
          label: 'Total de Compras',
          value: customer.profiles.qdb?.purchaseHistory?.length,
        },
      ],
    },
    {
      key: 'eudora',
      name: 'Eudora',
      color: 'eudora',
      fields: [
        {
          label: 'Código Consultora',
          value: customer.profiles.eudora?.consultantCode,
        },
        {
          label: 'Nome Representante',
          value: customer.profiles.eudora?.representativeName,
        },
        { label: 'Regional', value: customer.profiles.eudora?.regional },
        {
          label: 'Ticket Médio',
          value: customer.profiles.eudora?.averageTicket?.toLocaleString(
            'pt-BR',
            { style: 'currency', currency: 'BRL' },
          ),
        },
        {
          label: 'Categoria Favorita',
          value: customer.profiles.eudora?.favoriteCategory,
        },
        {
          label: 'Total de Compras',
          value: customer.profiles.eudora?.purchaseHistory?.length,
        },
      ],
    },
    {
      key: 'oui',
      name: 'Oui',
      color: 'oui',
      fields: [
        { label: 'ID Oui', value: customer.profiles.oui?.ouiId },
        {
          label: 'Nível de Associação',
          value: customer.profiles.oui?.membershipLevel,
        },
        {
          label: 'Ticket Médio',
          value: customer.profiles.oui?.averageTicket?.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL',
          }),
        },
        {
          label: 'Categoria Favorita',
          value: customer.profiles.oui?.favoriteCategory,
        },
        {
          label: 'Total de Compras',
          value: customer.profiles.oui?.purchaseHistory?.length,
        },
      ],
    },
  ]

  const activeBrands = brandConfigs.filter(
    (brand) => customer.profiles[brand.key],
  )

  if (activeBrands.length === 0) {
    return (
      <div className="profile-card">
        <h3>Interações por Marca</h3>
        <p className="text-muted">
          Nenhum perfil de marca encontrado para este cliente.
        </p>
      </div>
    )
  }

  return (
    <div className="profile-card">
      <h3>Interações por Marca</h3>
      <div className="brands-container">
        {activeBrands.map((brand) => (
          <div key={brand.key} className={`brand-card ${brand.color}`}>
            <h4>{brand.name}</h4>
            <div className="brand-details">
              {brand.fields.map((field, idx) =>
                field.value ? (
                  <div key={idx} className="brand-field">
                    <strong>{field.label}:</strong> <span>{field.value}</span>
                  </div>
                ) : null,
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
