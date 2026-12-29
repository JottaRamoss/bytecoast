import { process, site } from '../data/site'
import { Braces, Workflow, Code2, CheckCircle2 } from 'lucide-react'
const icons = [Braces, Workflow, Code2, CheckCircle2]
export default function About() {
  return (
    <section id="sobre" className="section about-section">
      <div className="container about-layout">
        <div className="about-copy">
          <span className="eyebrow">Sobre a ByteCoast</span>
          <h2>Comunicação direta. Desenvolvimento com propósito.</h2>
          <p>A ByteCoast é a iniciativa de {site.founder}, desenvolvedor full-stack. Trabalhamos para transformar necessidades reais de empresas em software, com escopo claro e acompanhamento ao longo do projeto.</p>
          <p>Atendimento remoto a partir do {site.city}. O foco está em desenvolver soluções adequadas à realidade de cada negócio.</p>
          <div className="tech-list flex flex-wrap gap-2" aria-label="Tecnologias de desenvolvimento">
            {['JavaScript', 'TypeScript', 'React', 'PHP', 'Node.js', 'MySQL'].map(tech => (
              <span key={tech} className="tech-pill">{tech}</span>
            ))}
          </div>
        </div>
        <div className="process-list">
          <h3>Como trabalhamos</h3>
          {process.map((step, index) => {
            const Icon = icons[index]
            return <div className="process-step" key={step.title}>
              <span className="process-icon"><Icon size={21} strokeWidth={1.6} /></span>
              <div><h4>{step.title}</h4><p>{step.description}</p></div>
            </div>
          })}
        </div>
      </div>
    </section>
  )
}
