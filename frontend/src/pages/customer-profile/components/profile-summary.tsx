import type { UnifiedCustomer } from '../../../types/customer'

interface ProfileSummaryProps {
  customer: UnifiedCustomer
}

export function ProfileSummary({ customer }: ProfileSummaryProps) {
  return (
    <div className="profile-card">
      <h2>{customer.name}</h2>
      <p>
        <strong>Email:</strong> {customer.email}
      </p>
      <p>
        <strong>CPF:</strong> {customer.cpf || 'Não informado'}
      </p>
      <p>
        <strong>ID Unificado:</strong> <code>{customer.id}</code>
      </p>
    </div>
  )
}
