import GlassCard from './GlassCard.jsx'

function MetricCard({ icon: Icon, label, value, detail, tone = 'green' }) {
  return (
    <GlassCard className={`metric-card tone-${tone}`}>
      {Icon && (
        <span className="icon-bubble" aria-hidden="true">
          <Icon size={19} strokeWidth={2} />
        </span>
      )}
      <span className="metric-label">{label}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </GlassCard>
  )
}

export default MetricCard
