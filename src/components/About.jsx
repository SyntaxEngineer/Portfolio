import { profile } from '../data/portfolioData'

export default function About() {
  return (
    <section className="shell about-band section-space" id="about" aria-labelledby="about-title">
      <div className="about-grid">
        <div>
          <p className="eyebrow">Engineering Profile</p>
          <h2 id="about-title">About me</h2>
          <div className="about-copy">
            {profile.about.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="metrics-grid" aria-label="Key career metrics">
          {profile.highlights.map((item) => (
            <div className="metric-card" key={item.label}>
              <strong>{item.metric}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
