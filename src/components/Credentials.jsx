import awsLogo from '../assets/logos/aws.png'
import azLogo from '../assets/logos/az.png'
import azdLogo from '../assets/logos/azd.png'
import bitsLogo from '../assets/logos/bits.png'
import snsLogo from '../assets/logos/sns.png'
import { certifications, education } from '../data/portfolioData'

const logoMap = {
  bits: bitsLogo,
  sns: snsLogo,
  aws: awsLogo,
  az: azLogo,
  azd: azdLogo,
}

export default function Credentials() {
  return (
    <section className="shell credentials section-space" id="credentials" aria-labelledby="credentials-title">
      <div>
        <p className="eyebrow">Academic Foundation</p>
        <h2 id="credentials-title">Education</h2>
        <ul className="credential-list">
          {education.map((edu) => (
            <li key={edu.degree} className="credential-item">
              <div className="cred-logo">
                <img src={logoMap[edu.logoKey]} alt={edu.institution} />
              </div>
              <div>
                <strong>{edu.degree}</strong>
                <span className="cred-org">{edu.institution}</span>
                <span className="cred-meta">
                  {edu.period} · {edu.detail}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="eyebrow">Verified Cloud &amp; AI Credentials</p>
        <h2>Certifications</h2>
        <ul className="credential-list">
          {certifications.map((cert) => (
            <li key={cert.name} className="credential-item">
              <div className="cred-logo">
                {logoMap[cert.logoKey] ? (
                  <img src={logoMap[cert.logoKey]} alt={cert.issuer} />
                ) : (
                  <span className="anthropic-badge" aria-hidden="true">AI</span>
                )}
              </div>
              <div>
                <strong>{cert.name}</strong>
                <span className="cred-meta">
                  {cert.issuer} · {cert.year} · <span className="cert-tag">{cert.category}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
