import { Globe, ShoppingBag, Layers3 } from 'lucide-react'
import { services, type ServiceChoice } from '../data/site'
const icons = [Globe, ShoppingBag, Layers3]
export default function Services({ onSelect }: { onSelect: (choice: ServiceChoice) => void }) {
  return (
    <section className="section services-section" id="servicos">
      <div className="container">
        <div className="section-heading split-heading">
          <div><span className="eyebrow">Nossas soluções</span><h2>Do site à operação.</h2></div>
          <p>Desenvolvimento orientado ao que seu negócio precisa para apresentar, vender e organizar melhor.</p>
        </div>
        <div className="service-grid">
          {services.map((service, index) => {
            const Icon = icons[index]
            return <article key={service.id} className="service-card">
              <span className="service-icon"><Icon size={25} strokeWidth={1.7} /></span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>{service.deliverables.map(item => <li key={item}><span className="list-dot" />{item}</li>)}</ul>
              <a className="service-link" href="#contato" onClick={() => onSelect(service.choice)}>
                Conversar sobre esta solução
              </a>
            </article>
          })}
        </div>
      </div>
    </section>
  )
}
