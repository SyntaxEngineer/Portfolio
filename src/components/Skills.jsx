import { FiCloud, FiCode, FiCpu, FiDatabase, FiLayers, FiShield } from 'react-icons/fi'
import { skillCategories } from '../data/portfolioData'
import Tags from './Tags'

const iconMap = {
  code: FiCode,
  database: FiDatabase,
  cloud: FiCloud,
  shield: FiShield,
  layers: FiLayers,
  cpu: FiCpu,
}

export default function Skills() {
  return (
    <section className="skills-band" id="skills" aria-labelledby="skills-title">
      <div className="shell section-space">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Full-Stack, Cloud &amp; Applied AI</p>
            <h2 id="skills-title">Technical skills</h2>
          </div>
        </div>
        <div className="skill-grid">
          {skillCategories.map(({ title, iconKey, stack, evidence }) => {
            const Icon = iconMap[iconKey] || FiCode
            return (
              <article className="skill-card" key={title}>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <Tags items={stack} />
                <p>{evidence}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
