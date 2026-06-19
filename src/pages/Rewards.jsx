import { Bookmark, Heart, Search, ShoppingBag, TicketPercent, WalletCards } from 'lucide-react'
import GlassCard from '../components/GlassCard.jsx'
import Page from '../components/Page.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import { partners, rewardCategories, rewards } from '../data/ecopointsData.js'

function Rewards() {
  return (
    <Page
      eyebrow="Reward catalog"
      title="Redeem for groceries"
      description="Search grocery vouchers, rice, school supplies, mobile load, utility bill credits, and partner-store offers."
    >
      <section className="wallet-hero glass-card">
        <div>
          <span className="eyebrow">Available balance</span>
          <h2>12,840 EcoPoints</h2>
          <p>4 premium grocery rewards available today.</p>
        </div>
        <WalletCards size={48} />
      </section>

      <GlassCard className="search-card">
        <Search size={18} />
        <span>Search vouchers, rice, load, bills...</span>
      </GlassCard>

      <div className="category-row" aria-label="Reward categories">
        {rewardCategories.map((category) => (
          <button key={category} className={category === 'All' ? 'active' : ''} type="button">
            {category}
          </button>
        ))}
      </div>

      <section className="reward-grid">
        {rewards.map((reward) => (
          <GlassCard key={reward.name} className="reward-card">
            <button className="save-reward" type="button" aria-label={`Save ${reward.name}`}>
              <Heart size={17} />
            </button>
            <div className="reward-icon">
              {reward.category === 'Groceries' ? <ShoppingBag size={22} /> : <TicketPercent size={22} />}
            </div>
            <span className="badge">{reward.tag}</span>
            <h2>{reward.name}</h2>
            <p>{reward.partner} • {reward.category}</p>
            <div className="reward-footer">
              <strong>{reward.points} pts</strong>
              <button className="gradient-button compact" type="button">
                <Bookmark size={15} />
                Redeem
              </button>
            </div>
          </GlassCard>
        ))}
      </section>

      <section className="two-column">
        <GlassCard>
          <SectionHeader eyebrow="Grocery redemption" title="Voucher progress" />
          <ProgressBar label="Rice reward" value={82} />
          <ProgressBar label="Utility credits" value={54} />
          <ProgressBar label="School supplies" value={68} />
        </GlassCard>

        <GlassCard>
          <SectionHeader eyebrow="Partners" title="Stores and businesses" />
          <div className="partner-list">
            {partners.map((partner) => (
              <article key={partner.name}>
                <strong>{partner.name}</strong>
                <span>{partner.type} • {partner.perk}</span>
              </article>
            ))}
          </div>
        </GlassCard>
      </section>
    </Page>
  )
}

export default Rewards
