import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Bell,
  CalendarCheck,
  CheckCircle2,
  Gift,
  Leaf,
  QrCode,
  Recycle,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trophy,
  Truck,
  WalletCards,
} from 'lucide-react'
import GlassCard from '../components/GlassCard.jsx'
import MetricCard from '../components/MetricCard.jsx'
import Page from '../components/Page.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import { impactStats, notifications, quickActions, recentActivities, tips } from '../data/ecopointsData.js'

const statIcons = [WalletCards, Leaf, Sparkles, ShieldCheck]
const quickIcons = [QrCode, CalendarCheck, WalletCards, Leaf]
const activityIcons = [Recycle, ShoppingBag, Truck, CheckCircle2]

function Home() {
  return (
    <Page className="home-page">
      {/* ── Eco landscape hero banner ── */}
      <section className="eco-banner" aria-label="EcoPoints hero">
        <span className="eco-sun" aria-hidden="true" />
        <span className="eco-cloud" aria-hidden="true" />
        <span className="eco-cloud eco-cloud-2" aria-hidden="true" />
        <div className="eco-banner-content">
          <span className="eco-pts-chip">🌿 +320 EcoPoints earned today</span>
          <h2>Scan. Recycle.<br />Get rewarded.</h2>
          <Link className="gradient-button compact" to="/scanner">
            Start scanning <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* ── Stats strip ── */}
      <section className="metrics-grid">
        {impactStats.map((stat, index) => (
          <MetricCard key={stat.label} icon={statIcons[index]} {...stat} />
        ))}
      </section>

      {/* ── Hero card with CSS nature illustration ── */}
      <GlassCard className="hero-card">
        <div className="eco-illustration" aria-hidden="true">
          <span className="sun-orb" />
          <span className="leaf leaf-a" />
          <span className="leaf leaf-b" />
          <span className="recycle-loop">
            <QrCode size={32} />
          </span>
          <span className="floating-ticket">+320 pts</span>
        </div>
        <div className="hero-copy">
          <span className="eyebrow">Onboarding</span>
          <h2>Scan. Weigh. Redeem.</h2>
          <p>Weight-based points from plastic, cans, and paper — redeemable for groceries, bill credits, and more.</p>
          <div className="hero-stat-strip">
            <span>326 kg recycled</span>
            <span>184 kg CO₂ saved</span>
            <span>18 rewards</span>
          </div>
        </div>
        <div className="hero-actions">
          <Link className="gradient-button" to="/scanner">
            Start scanning <ArrowRight size={16} />
          </Link>
          <Link className="ghost-button" to="/rewards">View rewards</Link>
        </div>
      </GlassCard>

      {/* ── Auth card ── */}
      <GlassCard className="auth-card">
        <div className="auth-card-header">
          <span className="eyebrow">Authentication</span>
          <span className="secure-chip">Secure</span>
        </div>
        <h2>Welcome back</h2>
        <div className="mini-wallet-card">
          <span>Wallet balance</span>
          <strong>12,840</strong>
          <small>EcoPoints available</small>
        </div>
        <div className="input-stack" aria-label="Authentication preview">
          <span>Email or mobile number</span>
          <span>Password</span>
        </div>
        <Link className="gradient-button full" to="/profile">Login</Link>
        <div className="auth-links">
          <Link to="/profile">Register</Link>
          <Link to="/profile">Forgot password</Link>
        </div>
        <Link className="google-button full" to="/profile">Continue with Google</Link>
      </GlassCard>

      {/* ── Quick dock — all links to their pages ── */}
      <GlassCard className="interactive-dock">
        <Link className="dock-action dock-scan" to="/scanner">
          <QrCode size={20} />
          <span>Scan</span>
        </Link>
        <Link className="dock-action dock-pickup" to="/pickup">
          <Truck size={20} />
          <span>Pickup</span>
        </Link>
        <Link className="dock-action dock-reward" to="/rewards">
          <Gift size={20} />
          <span>Reward</span>
        </Link>
        <Link className="dock-action dock-impact" to="/dashboard">
          <Leaf size={20} />
          <span>Impact</span>
        </Link>
      </GlassCard>

      {/* ── Quick actions ── */}
      <SectionHeader eyebrow="Quick actions" title="What would you like to do?" />
      <div className="quick-grid">
        {quickActions.map((action, index) => {
          const Icon = quickIcons[index]
          return (
            <Link className="quick-action glass-card" key={action.label} to={action.path}>
              <span className="quick-icon">
                <Icon size={19} />
              </span>
              <strong>{action.label}</strong>
              <span>{action.helper}</span>
            </Link>
          )
        })}
      </div>

      {/* ── Recent activity ── */}
      <GlassCard>
        <SectionHeader eyebrow="Recent activity" title="Latest EcoPoints" action="Synced" />
        <div className="activity-list">
          {recentActivities.map((activity, index) => {
            const Icon = activityIcons[index]
            return (
              <article key={activity.title} className="activity-row">
                <span className={`activity-icon activity-tone-${index + 1}`}>
                  <Icon size={17} />
                </span>
                <div>
                  <strong>{activity.title}</strong>
                  <span>{activity.meta}</span>
                </div>
                <div>
                  <strong>{activity.points}</strong>
                  <span>{activity.time}</span>
                </div>
              </article>
            )
          })}
        </div>
      </GlassCard>

      {/* ── Challenges ── */}
      <GlassCard>
        <SectionHeader eyebrow="Challenges" title="Daily and monthly goals" />
        <div className="challenge-banner">
          <Trophy size={20} />
          <div>
            <strong>June Eco Sprint</strong>
            <span>Recycle 25 kg to unlock a grocery bonus.</span>
          </div>
        </div>
        <ProgressBar label="Daily check-in streak" value={100} />
        <ProgressBar label="June recycling challenge" value={64} />
        <ProgressBar label="Referral program" value={40} />
      </GlassCard>

      {/* ── Notifications ── */}
      <GlassCard>
        <SectionHeader eyebrow="Notifications" title="Rewards and pickup updates" />
        <div className="notification-list">
          {notifications.map((item) => (
            <article key={item.title}>
              <Bell size={16} />
              <div>
                <strong>{item.title}</strong>
                <span>{item.message}</span>
              </div>
            </article>
          ))}
        </div>
      </GlassCard>

      {/* ── Tips ── */}
      <GlassCard>
        <SectionHeader eyebrow="Learn" title="Recycling tips" />
        <div className="tip-list">
          {tips.map((tip) => (
            <article key={tip.title}>
              <Leaf size={16} />
              <div>
                <strong>{tip.title}</strong>
                <span>{tip.readTime}</span>
              </div>
            </article>
          ))}
        </div>
      </GlassCard>
    </Page>
  )
}

export default Home
