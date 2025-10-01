interface EngagementMetricsProps {
  score: number
  level: 'Iniciante' | 'Engajado' | 'Fidelizado' | 'Embaixador'
  recommendations: string[]
}

export function EngagementMetrics({
  score,
  level,
  recommendations,
}: EngagementMetricsProps) {
  return (
    <div className="profile-card">
      <h3>Métricas de Engajamento</h3>
      <div className="score__container">
        <span className="score__value">{score}</span>
        <div className="score__info">
          <span className="score__label">Boticário Engagement Score</span>
          <strong>{level}</strong>
        </div>
      </div>
      <p className="score__description">
        Este score representa a diversidade de interações do cliente com as
        marcas e canais do Grupo Boticário. Scores mais altos indicam maior
        lealdade e potencial de cross-sell.
      </p>

      {recommendations.length > 0 && (
        <>
          <h3>Ideias de e-mails</h3>

          <div className="score__ideas">
            {recommendations.map((recommendation) => (
              <span>- {recommendation}</span>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
