import { BarChart3, CloudSun, Coins, Droplets, Scale, Trees, Wind } from 'lucide-react'
import GlassCard from '../components/GlassCard.jsx'
import MetricCard from '../components/MetricCard.jsx'
import Page from '../components/Page.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import { impactStats, notifications, transactions } from '../data/ecopointsData.js'

const icons = [Coins, Trees, Scale, BarChart3]

function Dashboard() {
  return (
    <Page
      eyebrow="Home dashboard"
      title="Impact at a glance"
      description="Animated-looking stats, point history, carbon tracking, and live app updates for your recycling journey."
    >
      <section className="wallet-hero glass-card">
        <div>
          <span className="eyebrow">Digital wallet</span>
          <h2>12,840 EcoPoints</h2>
          <p>Enough for a grocery voucher, mobile load credit, or rice reward.</p>
          <div className="colored-chip-row">
            <button className="color-chip chip-green" type="button">
              <Wind size={15} />
              CO2
            </button>
            <button className="color-chip chip-blue" type="button">
              <Droplets size={15} />
              Water
            </button>
            <button className="color-chip chip-gold" type="button">
              <Trees size={15} />
              Trees
            </button>
          </div>
        </div>
        <div className="wallet-ring" aria-label="82 percent progress to next reward">
          <span>82%</span>
        </div>
      </section>

      <section className="metrics-grid">
        {impactStats.map((stat, index) => (
          <MetricCard key={stat.label} icon={icons[index]} {...stat} />
        ))}
      </section>

      <section className="two-column">
        <GlassCard>
          <SectionHeader eyebrow="Weight system" title="Point calculation" />
          <div className="transaction-list">
            {transactions.map((item) => (
              <article key={`${item.material}-${item.date}`}>
                <div>
                  <strong>{item.material}</strong>
                  <span>{item.weight} at {item.rate}</span>
                </div>
                <strong>{item.points}</strong>
              </article>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <SectionHeader eyebrow="Carbon tracker" title="Environmental impact" />
          <div className="impact-chart" aria-label="Carbon footprint progress chart">
            <span style={{ height: '42%' }} />
            <span style={{ height: '58%' }} />
            <span style={{ height: '76%' }} />
            <span style={{ height: '64%' }} />
            <span style={{ height: '88%' }} />
          </div>
          <ProgressBar label="Monthly CO2 reduction goal" value={73} />
          <div className="impact-note">
            <CloudSun size={18} />
            <span>You helped avoid 184 kg of CO2 this quarter.</span>
          </div>
        </GlassCard>
      </section>

      <GlassCard>
        <SectionHeader eyebrow="Notification center" title="Updates that need attention" />
        <div className="notification-list">
          {notifications.map((item) => (
            <article key={item.title}>
              <span className="notification-type">{item.type}</span>
              <div>
                <strong>{item.title}</strong>
                <span>{item.message}</span>
              </div>
            </article>
          ))}
        </div>
      </GlassCard>
    </Page>
  )
}

export default Dashboard
