import {
  FiArrowUpRight,
  FiDatabase,
  FiFileText,
  FiGitPullRequest,
  FiLayers,
  FiShield,
  FiUsers,
} from 'react-icons/fi'
import { selectedWork } from '../data/portfolioData'
import Tags from './Tags'

const iconMap = {
  layers: FiLayers,
  users: FiUsers,
  fileCheck: FiFileText,
  database: FiDatabase,
  shield: FiShield,
  git: FiGitPullRequest,
}

export default function SelectedWork({ onSelectWork, triggerRef }) {
  return (
    <section className="work-band" id="work" aria-labelledby="work-title">
      <div className="shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Production Engineering · Cognizant (DART Platform)</p>
            <h2 id="work-title">Selected work</h2>
          </div>
        </div>
        <div className="work-grid">
          {selectedWork.map((item) => {
            const Icon = iconMap[item.iconKey] || FiLayers
            return (
              <article className="work-card" key={item.id}>
                <div className="work-meta">
                  <span className="work-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <span>{item.type}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <div className="card-outcome">
                  <span>Key Outcome</span>
                  <p>{item.outcome}</p>
                </div>
                <Tags items={item.stack} />
                <button
                  type="button"
                  className="details-button"
                  aria-haspopup="dialog"
                  aria-label={`View details: ${item.title}`}
                  onClick={(event) => {
                    triggerRef.current = event.currentTarget
                    onSelectWork(item)
                  }}
                >
                  View architecture &amp; details <FiArrowUpRight aria-hidden="true" />
                </button>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
