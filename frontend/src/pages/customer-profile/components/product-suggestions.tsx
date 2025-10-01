import type { Recommendation } from '../../../types/recommendation'

interface ProductSuggestionsProps {
  recommendations: Recommendation[]
}

export function ProductSuggestions({
  recommendations,
}: ProductSuggestionsProps) {
  return (
    <div className="profile-card">
      <h3 className="profile-card__title">
        <img src="/lightbulb.svg" alt="icon" /> Oportunidades e Recomendações
      </h3>
      {recommendations.length > 0 ? (
        <ul className="recommendation-list">
          {recommendations.map((rec, index) => (
            <li key={index} className="recommendation-item">
              <p>
                <strong>Sugestão:</strong> {rec.productSuggestion} (
                <strong>{rec.targetBrand}</strong>)
              </p>
              <p>
                <strong>Motivo:</strong> {rec.reasoning}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p>
          Nenhuma recomendação específica gerada para este cliente no momento.
        </p>
      )}
    </div>
  )
}
