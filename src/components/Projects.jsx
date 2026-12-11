import logiflowImg from '../assets/logiflow.png'
import marketmindImg from '../assets/marketmind.png'
import { personalProjects, profile } from '../data/portfolioData'
import Tags from './Tags'
import { FiArrowUpRight, FiGithub } from 'react-icons/fi'

const projectImages = {
  logiflow: logiflowImg,
  marketmind: marketmindImg,
}

export default function Projects() {
  return (
    <section className="project-band" id="projects" aria-labelledby="project-title">
      <div className="shell section-space">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Cloud, FinTech &amp; Generative AI Builds</p>
            <h2 id="project-title">Featured projects</h2>
          </div>
          <a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub (@SyntaxEngineer) <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>

        {personalProjects.map((project) => (
          <article
            key={project.id}
            className={project.featured ? 'project-feature' : 'project-feature project-spaced'}
          >
            <div className="project-copy">
              <p className="eyebrow">{project.eyebrow}</p>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <ul className="project-points">
                {project.points.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
              <Tags items={project.stack} />
              {project.repoUrl && (
                <div className="project-actions">
                  <a
                    className="project-repo-link"
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FiGithub aria-hidden="true" /> View source code <FiArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
            <figure className="project-shot">
              <div>
                <img
                  src={projectImages[project.imageKey]}
                  alt={project.caption}
                  loading="lazy"
                />
              </div>
              <figcaption>{project.caption}</figcaption>
            </figure>
          </article>
        ))}
      </div>
    </section>
  )
}
