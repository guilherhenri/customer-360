import './customer-profile.css'

import { BrandInteractions } from './components/brand-interactions'
import { ProfileSummary } from './components/profile-summary'
import { EngagementMetrics } from './components/engagement-metrics'
import { ProductSuggestions } from './components/product-suggestions'
import { useCustomer } from '../../hooks/use-customer'

export function CustomerProfilerPage() {
  const { customer, recommendations, isLoading, error } = useCustomer()

  return (
    <div className="customer-profile">
      <header className="customer-profile__header">
        <h1 className="header__title">Visão Unificada</h1>
      </header>

      <main className="dashboard-main">
        {isLoading && <p className="status-message">Carregando perfil...</p>}
        {error && <p className="status-message error">{error}</p>}

        {customer && recommendations && (
          <div className="main-grid">
            <div className="grid-col-1">
              <ProfileSummary customer={customer} />
              <EngagementMetrics {...recommendations.engagement} />
              <ProductSuggestions
                recommendations={recommendations.recommendations}
              />
            </div>
            <div className="grid-col-2">
              <BrandInteractions customer={customer} />
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
