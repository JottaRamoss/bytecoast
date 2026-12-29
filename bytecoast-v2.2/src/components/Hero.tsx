import { asset } from '../data/site'
export default function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-heading">
      <div className="hero-orb" aria-hidden="true" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">Software house <span></span> Rio de Janeiro</p>
          <h1 id="hero-heading">Engenharia de software para <em>negócios.</em></h1>
          <p className="hero-description">Sites, lojas virtuais e sistemas sob medida para transformar necessidades de empresas em soluções digitais bem construídas.</p>
          <div className="hero-actions flex flex-wrap items-center gap-3">
            <a className="button button-primary button-large" href="#contato">Solicitar orçamento</a>
            <a className="button button-outline button-large" href="#demonstracoes">Explorar demonstrações</a>
          </div>
          <div className="hero-note">Atendimento direto · Projetos personalizados · Do planejamento à entrega</div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <img src={asset('hero-art.webp')} alt="" fetchPriority="high" width="1448" height="1086" />
        </div>
      </div>
    </section>
  )
}
