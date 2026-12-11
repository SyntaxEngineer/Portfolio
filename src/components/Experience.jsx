import ctsLogo from '../assets/logos/cts.png'
import { experienceData } from '../data/portfolioData'

export default function Experience() {
  return (
    <section className="shell experience section-space" id="experience" aria-labelledby="experience-title">
      <div className="experience-intro">
        <p className="eyebrow">Career Progression</p>
        <h2 id="experience-title">Experience</h2>
        <div className="company-header">
          <img src={ctsLogo} alt="Cognizant logo" className="company-logo" width="44" height="44" />
          <div>
            <h3>{experienceData.company}</h3>
            <p className="experience-date">
              {experienceData.period} · {experienceData.location}
            </p>
          </div>
        </div>
        <p className="team-context">{experienceData.teamContext}</p>
        <ol className="career-path" aria-label="Career progression">
          {experienceData.progression.map(({ role, current }) => (
            <li key={role} className={current ? 'current-role' : undefined}>
              <span>{role}</span>
              {current && <span className="role-badge">Current</span>}
            </li>
          ))}
        </ol>
      </div>
      <div className="experience-body">
        {experienceData.highlights.map(({ title, detail }) => (
          <div className="experience-entry" key={title}>
            <h3>{title}</h3>
            <p>{detail}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
