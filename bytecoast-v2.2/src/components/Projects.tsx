import { ChevronDown } from 'lucide-react'
import { projects } from '../data/site'
export default function Projects() {
  return (
    <section className="section project-section" id="projetos">
      <div className="container">
        <div className="section-heading split-heading">
          <div><span className="eyebrow">Portfólio</span><h2>Experiência em projetos reais.</h2></div>
          <p>Conheça projetos selecionados da trajetória profissional do fundador da ByteCoast, desenvolvidos para diferentes necessidades.</p>
        </div>
        <div className="project-grid">
          {projects.map(project => (
            <article key={project.id} className="project-card">
              <div className={`project-cover ${project.tone}`} aria-hidden="true">
                <span className="decor-orbit orbit-one"></span><span className="decor-orbit orbit-two"></span>
                <span className="project-wordmark">{project.shortName}</span>
                <span className="project-cover-type">{project.type}</span>
              </div>
              <div className="project-body">
                <span className="project-type">{project.type}</span>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                <details>
                  <summary>Escopo do projeto <ChevronDown size={18} /></summary>
                  <ul>{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
                </details>
              </div>
            </article>
          ))}
        </div>
        <p className="project-note">Projetos anteriores à criação da ByteCoast. Capas tipográficas ilustrativas.</p>
      </div>
    </section>
  )
}
