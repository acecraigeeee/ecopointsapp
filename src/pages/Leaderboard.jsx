import { Award, Medal, Sparkles, Trophy } from 'lucide-react'
import GlassCard from '../components/GlassCard.jsx'
import Page from '../components/Page.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import { achievements, leaderboard } from '../data/ecopointsData.js'

function Leaderboard() {
  return (
    <Page
      eyebrow="Eco leaderboard"
      title="Community rankings"
      description="Compare EcoPoints, collect badges, and unlock achievement rewards for consistent recycling."
    >
      <section className="podium glass-card">
        <div>
          <Medal size={28} />
          <span>2</span>
          <strong>Juan</strong>
        </div>
        <div className="winner">
          <Trophy size={34} />
          <span>1</span>
          <strong>Mika</strong>
        </div>
        <div>
          <Award size={28} />
          <span>3</span>
          <strong>You</strong>
        </div>
      </section>

      <GlassCard>
        <SectionHeader eyebrow="Rankings" title="Top recyclers this month" />
        <div className="leaderboard-list">
          {leaderboard.map((person) => (
            <article key={person.rank} className={person.name === 'You' ? 'current-user' : ''}>
              <span>#{person.rank}</span>
              <div>
                <strong>{person.name}</strong>
                <small>{person.badge}</small>
              </div>
              <strong>{person.points}</strong>
            </article>
          ))}
        </div>
      </GlassCard>

      <GlassCard>
        <SectionHeader eyebrow="Achievements" title="Milestones and badges" />
        <div className="achievement-list">
          {achievements.map((item) => (
            <article key={item.title}>
              <Sparkles size={18} />
              <div>
                <strong>{item.title}</strong>
                <span>{item.reward}</span>
                <ProgressBar label="Progress" value={item.progress} />
              </div>
            </article>
          ))}
        </div>
      </GlassCard>
    </Page>
  )
}

export default Leaderboard
