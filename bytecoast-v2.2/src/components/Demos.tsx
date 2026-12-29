import { CircleCheck, ExternalLink, CalendarDays, ShoppingBag, LayoutDashboard, Check } from 'lucide-react'
import { demos, demoHref } from '../data/demos'
import './DemosGallery.css'
import { asset, site } from '../data/site'

const tileIcons = [CalendarDays, ShoppingBag, LayoutDashboard]

export default function Demos() {
  return (
    <section className="section demo-section" id="demonstracoes">
      <div className="container">
        <div className="section-heading split-heading">
          <div><span className="eyebrow">Experimente na prática</span><h2>Software que você pode testar.</h2></div>
          <p>Explore modelos funcionais e experimente como cada solução pode ser adaptada à sua empresa.</p>
        </div>
        <div className="demo-feature">
          <div className="demo-picture">
            <img src={asset('cardapio-demo.webp')} alt="Seis fotos ilustrativas dos produtos do cardápio demonstrativo" loading="lazy" decoding="async" fetchPriority="low" width="1536" height="1024" />
            <span className="demo-picture-label">Demonstração de cardápio digital</span>
          </div>
          <div className="demo-copy">
            <div className="demo-kicker"><span></span> Modelo interativo disponível</div>
            <h3>Cardápio digital com carrinho.</h3>
            <p>Uma experiência completa de seleção de produtos e montagem de pedidos, com mensagem preparada para o WhatsApp.</p>
            <ul className="demo-checks">
              {['Catálogo, busca e categorias', 'Carrinho e cálculo do total', 'Simulação de pedido pelo WhatsApp'].map(item => <li key={item}><CircleCheck size={17} strokeWidth={1.8} />{item}</li>)}
            </ul>
            <a className="button button-primary" href={site.demoUrl} target="_blank" rel="noopener noreferrer">Testar demonstração <ExternalLink size={16} /></a>
            <p className="demo-note">Loja, preços e imagens ilustrativos. Não envia pedidos reais.</p>
          </div>
        </div>
        <div className="demo-gallery">
          {demos.map((demo, index) => {
            const Icon = tileIcons[index]
            return (
              <article className="demo-tile" key={demo.id}>
                <div className={`demo-tile-art tone-${demo.tone}`} aria-hidden="true">
                  <div className="demo-tile-glow" />
                  <div className="demo-tile-preview">
                    <div className="demo-tile-preview-top"><span/><span/><span/></div>
                    <div className="demo-tile-preview-body">
                      <div className="demo-tile-preview-icon"><Icon size={26} strokeWidth={1.6}/></div>
                      {demo.id === 'agendamento' ? <div className="demo-tile-calendar">
                        <div><span>Ter</span><span>Qua</span><span>Qui</span><span>Sex</span></div>
                        <div><b>9</b><b>10</b><b className="selected-day">11</b><b>12</b></div>
                        <div className="tile-time"><Check size={10}/> 14:30</div>
                      </div> : demo.id === 'loja' ? <div className="demo-tile-catalog">
                        <span/><span/><span/><i>＋</i><i>＋</i><i>＋</i>
                      </div> : <div className="demo-tile-bars">
                        <span style={{height:'36%'}}/><span style={{height:'57%'}}/><span style={{height:'44%'}}/><span style={{height:'73%'}}/><span style={{height:'64%'}}/><span style={{height:'91%'}}/>
                      </div>}
                    </div>
                  </div>
                </div>
                <div className="demo-tile-body">
                  <p className="demo-tile-audience">{demo.audience}</p>
                  <h3>{demo.name}</h3>
                  <p>{demo.description}</p>
                  <a className="button button-outline" href={demoHref(demo.id)}>{demo.linkText}</a>
                </div>
              </article>
            )
          })}
        </div>
        <p className="demo-gallery-note">Todos os exemplos são fictícios, sem cobrança e sem transações reais.</p>
      </div>
    </section>
  )
}
