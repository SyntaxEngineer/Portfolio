import { FiArrowRight, FiArrowUpRight, FiMail, FiPhone } from 'react-icons/fi'
import { profile } from '../data/portfolioData'
import ResumeLink from './ResumeLink'

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="shell footer-inner">
        <div>
          <p className="eyebrow footer-eyebrow">What&apos;s Next</p>
          <h2>Get in touch</h2>
          <p>
            Open to Senior / Full-Stack .NET, Distributed Systems, and Applied AI Engineering opportunities
          </p>
          <div className="contact-direct">
            <a href={`mailto:${profile.email}`}>
              <FiMail aria-hidden="true" /> {profile.email}
            </a>
            {/* <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>
              <FiPhone aria-hidden="true" /> {profile.phone}
            </a> */}
          </div>
        </div>
        <div className="footer-links">
          <a href={`mailto:${profile.email}`}>
            Email <FiArrowRight aria-hidden="true" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn <FiArrowUpRight aria-hidden="true" />
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub <FiArrowUpRight aria-hidden="true" />
          </a>
          <ResumeLink className="footer-resume" label="Résumé PDF" />
        </div>
      </div>
    </footer>
  )
}
