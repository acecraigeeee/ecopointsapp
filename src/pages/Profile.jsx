import { Building2, CreditCard, History, LockKeyhole, Settings, ShieldCheck, UserRound } from 'lucide-react'
import GlassCard from '../components/GlassCard.jsx'
import Page from '../components/Page.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import { partners, recentActivities, rewards, transactions } from '../data/ecopointsData.js'

const adminStats = [
  { label: 'Users', value: '8,420' },
  { label: 'Rewards', value: '126' },
  { label: 'Transactions', value: '42.8k' },
  { label: 'Partners', value: '34' },
]

function Profile() {
  return (
    <Page
      eyebrow="Profile and admin"
      title="Account center"
      description="Manage settings, review EcoPoints history, and preview admin tools for users, rewards, transactions, and partners."
    >
      <GlassCard className="profile-card">
        <div className="avatar" aria-hidden="true">
          <UserRound size={36} />
        </div>
        <div>
          <h2>Ace Eco Member</h2>
          <p>Level 4 • Rising Recycler • 12,840 points</p>
        </div>
      </GlassCard>

      <section className="settings-grid">
        {[
          ['Account settings', Settings],
          ['Payment and wallet', CreditCard],
          ['Login security', LockKeyhole],
          ['Verified recycler', ShieldCheck],
        ].map(([label, Icon]) => (
          <GlassCard key={label} className="setting-item" as="button">
            <Icon size={20} />
            <span>{label}</span>
          </GlassCard>
        ))}
      </section>

      <section className="two-column">
        <GlassCard>
          <SectionHeader eyebrow="Transaction history" title="Recent account activity" />
          <div className="activity-list compact-list">
            {recentActivities.map((activity) => (
              <article key={activity.title} className="activity-row">
                <History size={17} />
                <div>
                  <strong>{activity.title}</strong>
                  <span>{activity.meta}</span>
                </div>
                <strong>{activity.points}</strong>
              </article>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <SectionHeader eyebrow="Materials" title="Saved transaction rates" />
          <div className="transaction-list">
            {transactions.map((item) => (
              <article key={item.material}>
                <div>
                  <strong>{item.material}</strong>
                  <span>{item.rate}</span>
                </div>
                <strong>{item.weight}</strong>
              </article>
            ))}
          </div>
        </GlassCard>
      </section>

      <GlassCard>
        <SectionHeader eyebrow="Admin dashboard" title="Operations overview" action="Admin mode" />
        <div className="admin-grid">
          {adminStats.map((stat) => (
            <article key={stat.label}>
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
            </article>
          ))}
        </div>
        <div className="admin-panels">
          <article>
            <Building2 size={18} />
            <div>
              <strong>Partner businesses</strong>
              <span>{partners.map((partner) => partner.name).join(', ')}</span>
            </div>
          </article>
          <article>
            <CreditCard size={18} />
            <div>
              <strong>Reward inventory</strong>
              <span>{rewards.length} active rewards across grocery, school, bills, and mobile load.</span>
            </div>
          </article>
        </div>
      </GlassCard>
    </Page>
  )
}

export default Profile
