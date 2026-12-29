import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { projects } from '../data/site'
import './Projects.css'

const number = (n: number) => String(n).padStart(2, '0')

export default function Projects() {
  const [index, setIndex] = useState(0)
  const project = projects[index]
  const [browsing, setBrowsing] = useState(false)
  const move = (delta: number) => setIndex(i => (i + delta + projects.length) % projects.length)
  return (
    <section className="section project-section" id="projetos" aria-labelledby="work-title">
      <div className="container">
        <div className="section-heading split-heading">
          <div><span className="eyebrow">Portfólio</span><h2 id="work-title">Experiência em projetos reais.</h2></div>
          <p>Explore os trabalhos do fundador da ByteCoast e conheça as soluções desenvolvidas para cada projeto.</p>
        </div>
        <div className="work-picker" role="group" aria-label="Escolher projeto">
          {projects.map((item, i) => <button key={item.id} type="button" aria-pressed={index === i}
            aria-controls="work-feature" onClick={() => { setBrowsing(true); setIndex(i) }}>
            <span>{number(i + 1)}</span>{item.name}
          </button>)}
        </div>
        <div className="work-stage" id="work-feature" aria-live="polite" aria-atomic="true">
          <article key={project.id} className={'work-feature' + (browsing ? ' work-change' : '')}>
            <div className={'work-art ' + project.tone} aria-hidden="true">
              <div className="work-symbol"><i/><i/><i/></div>
              <div className="work-brand">{project.shortName}</div>
            </div>
            <div className="work-copy">
              <span className="eyebrow">{project.type}</span>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              {project.details.length > 0 && <ul>{project.details.map(detail => <li key={detail}><Check size={17}/>{detail}</li>)}</ul>}
            </div>
          </article>
        </div>
        <div className="work-bottom">
          <p className="project-note">Capas ilustrativas. Os projetos refletem a trajetória profissional do fundador.</p>
          <div className="work-controls">
            <span>{number(index + 1)} / {number(projects.length)}</span>
            <button type="button" aria-label="Projeto anterior" onClick={() => { setBrowsing(true); move(-1) }}><ArrowLeft size={19}/></button>
            <button type="button" aria-label="Próximo projeto" onClick={() => { setBrowsing(true); move(1) }}><ArrowRight size={19}/></button>
          </div>
        </div>
      </div>
    </section>
  )
}
