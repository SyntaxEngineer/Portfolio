import { FiArrowUpRight } from 'react-icons/fi'
import { resumeUrl } from '../site.config'

export default function ResumeLink({ className, label = 'View résumé' }) {
  const fallback = `${import.meta.env.BASE_URL}Mohan-Kumar-Resume.pdf`
  const linkOptions = resumeUrl
    ? { href: resumeUrl, target: '_blank', rel: 'noopener noreferrer' }
    : { href: fallback, download: 'Mohan-Kumar-Resume.pdf' }

  return (
    <a className={className} {...linkOptions}>
      {label} <FiArrowUpRight aria-hidden="true" />
    </a>
  )
}
