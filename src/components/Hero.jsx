import { FiActivity, FiArrowDownRight, FiArrowRight, FiCheck, FiMapPin } from 'react-icons/fi'
import portrait from '../assets/profile.png'
import { profile } from '../data/portfolioData'
import ResumeLink from './ResumeLink'

function WorkflowPreview() {
  return (
    <figure className="audit-preview">
      <figcaption className="audit-caption">
        <span>
          <FiActivity aria-hidden="true" /> DART Compensation Pipeline
        </span>
        <span>Live Workflow</span>
      </figcaption>
      <div className="audit-body">
        <div className="audit-title">
          <div>
            <span className="audit-label">Event</span>
            <strong>Fuel Surcharge Approved</strong>
          </div>
          <span className="audit-check" aria-label="Verified">
            <FiCheck aria-hidden="true" />
          </span>
        </div>
        <dl className="audit-fields">
          <div>
            <dt>Agreement</dt>
            <dd>PDF E-Signed · Verified</dd>
          </div>
          <div>
            <dt>API Latency (p95)</dt>
            <dd>&lt; 150 ms · 99.9% SLA</dd>
          </div>
        </dl>
        <div className="audit-diff">
          <div>
            <span>Before</span>
            <strong>Base Route Rate</strong>
          </div>
          <FiArrowRight aria-hidden="true" />
          <div>
            <span>After</span>
            <strong>Base + Fuel Surcharge</strong>
          </div>
        </div>
      </div>
    </figure>
  )
}

export default function Hero() {
  return (
    <section className="hero-band" id="top" aria-labelledby="hero-title">
      <div className="hero shell">
        <div className="hero-copy">
          <div className="hero-profile">
            <img src={portrait} alt="Mohan Kumar J" width="48" height="48" fetchPriority="high" />
            <div>
              <strong>{profile.name}</strong>
              <span>
                {profile.role} · {profile.company}
              </span>
            </div>
          </div>
          <p className="hero-badges">{profile.credentialsHeadline}</p>
          <h1 id="hero-title">
            {profile.heroTitleStart}
            <em>
              <span>{profile.heroTitleHighlight}</span>
            </em>
            {profile.heroTitleEnd}
          </h1>
          <p className="hero-intro">{profile.heroIntro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore DART &amp; production work <FiArrowDownRight aria-hidden="true" />
            </a>
            <ResumeLink className="button button-secondary" />
          </div>
        </div>
        <WorkflowPreview />
      </div>
      <div className="hero-strip">
        <div className="shell strip-inner">
          <p>
            {profile.stripStack.map((tech, idx) => (
              <span key={tech} className="strip-item">
                {idx > 0 && <span className="strip-sep" aria-hidden="true">/</span>}
                {tech}
              </span>
            ))}
          </p>
          <p>
            <FiMapPin aria-hidden="true" /> {profile.location}
          </p>
        </div>
      </div>
    </section>
  )
}
