import { MapPin, QrCode, ScanLine } from 'lucide-react'
import GlassCard from '../components/GlassCard.jsx'
import Page from '../components/Page.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import { nearbyCenters, transactions } from '../data/ecopointsData.js'

function Scanner() {
  return (
    <Page
      eyebrow="QR scanner"
      title="Scan recycling QR"
      description="Confirm recycling transactions, locate nearby centers, and preview weight-based EcoPoints before submission."
    >
      <section className="scanner-layout">
        <GlassCard className="scanner-card">
          <div className="scanner-frame" aria-label="QR scanner preview">
            <QrCode size={112} />
            <span className="scan-line" />
          </div>
          <button className="gradient-button full" type="button">
            <ScanLine size={18} />
            Scan center QR
          </button>
          <p>Works with partner recycling centers, pickup teams, and grocery redemption kiosks.</p>
        </GlassCard>

        <GlassCard className="map-card">
          <SectionHeader eyebrow="Locator" title="Nearby recycling centers" />
          <div className="map-view" aria-label="Map view of nearby recycling locations">
            <span className="map-pin pin-one" />
            <span className="map-pin pin-two" />
            <span className="map-pin pin-three" />
            <div className="map-route" />
          </div>
        </GlassCard>
      </section>

      <GlassCard>
        <SectionHeader eyebrow="Nearby" title="Open collection points" />
        <div className="location-list">
          {nearbyCenters.map((center) => (
            <article key={center.name}>
              <MapPin size={18} />
              <div>
                <strong>{center.name}</strong>
                <span>{center.distance} • {center.status}</span>
                <small>{center.materials}</small>
              </div>
            </article>
          ))}
        </div>
      </GlassCard>

      <GlassCard>
        <SectionHeader eyebrow="Transaction preview" title="Weight-based points" />
        <div className="transaction-list">
          {transactions.map((item) => (
            <article key={item.material}>
              <div>
                <strong>{item.material}</strong>
                <span>{item.weight} x {item.rate}</span>
              </div>
              <strong>{item.points}</strong>
            </article>
          ))}
        </div>
      </GlassCard>
    </Page>
  )
}

export default Scanner
