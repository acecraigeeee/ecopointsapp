import { CalendarClock, Gift, Send, Truck } from 'lucide-react'
import GlassCard from '../components/GlassCard.jsx'
import Page from '../components/Page.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import { pickupSteps } from '../data/ecopointsData.js'

function Pickup() {
  return (
    <Page
      eyebrow="Pickup request"
      title="Schedule recycling pickup"
      description="Request doorstep collection, track assigned collectors, and receive points once items are weighed."
    >
      <section className="two-column">
        <GlassCard className="request-card">
          <SectionHeader eyebrow="New request" title="Pickup details" />
          <div className="form-preview">
            <span>Address: 24 Mabini Street</span>
            <span>Materials: plastic, cans, paper</span>
            <span>Preferred time: Today, 2:00 PM</span>
            <span>Estimated weight: 18 kg</span>
          </div>
          <button className="gradient-button full" type="button">
            <CalendarClock size={18} />
            Schedule pickup
          </button>
        </GlassCard>

        <GlassCard>
          <SectionHeader eyebrow="Tracking" title="Current pickup" />
          <div className="timeline">
            {pickupSteps.map((step) => (
              <article key={step.label} className={step.status.toLowerCase()}>
                <span />
                <div>
                  <strong>{step.label}</strong>
                  <small>{step.detail}</small>
                </div>
                <em>{step.status}</em>
              </article>
            ))}
          </div>
        </GlassCard>
      </section>

      <section className="two-column">
        <GlassCard>
          <SectionHeader eyebrow="Monthly challenge" title="Recycle 25 kg this month" />
          <ProgressBar label="Current progress" value={64} />
          <div className="challenge-prize">
            <Gift size={20} />
            <span>Finish to unlock a 500-point milestone reward.</span>
          </div>
        </GlassCard>

        <GlassCard>
          <SectionHeader eyebrow="Referral" title="Invite friends" />
          <div className="referral-card">
            <Truck size={26} />
            <p>Give a friend 150 starter points. Earn 300 when they complete their first recycling transaction.</p>
            <button className="ghost-button full" type="button">
              <Send size={17} />
              Share invite
            </button>
          </div>
        </GlassCard>
      </section>
    </Page>
  )
}

export default Pickup
