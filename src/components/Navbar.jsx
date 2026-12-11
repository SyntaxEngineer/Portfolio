import { profile } from '../data/portfolioData'
import ResumeLink from './ResumeLink'

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="wordmark" href="#top">
          <span className="monogram" aria-hidden="true">
            {profile.monogram}
          </span>
          <span>{profile.name}</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#work">Selected Work</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#credentials">Credentials</a>
          <a href="#contact">Contact</a>
          <ResumeLink className="button button-small" label="Résumé" />
        </nav>
      </div>
    </header>
  )
}
