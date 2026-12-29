import { useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronRight, Minus, Plus, Search, ShoppingBag, Trash2, X } from 'lucide-react'
import './ShopDemo.css'

const catalogImage = `${import.meta.env.BASE_URL}assets/demo-shop/catalog.webp`
const products = [
  { id: 1, name: 'Vaso Horizonte', category: 'Decoração', price: 89.90, description: 'Cerâmica artesanal em areia', position: '0% 0%' },
  { id: 2, name: 'Luminária Serena', category: 'Iluminação', price: 249.90, description: 'Luz suave e base texturizada', position: '50% 0%' },
  { id: 3, name: 'Almofada Oliva', category: 'Têxteis', price: 74.90, description: 'Linho com toque natural', position: '100% 0%' },
  { id: 4, name: 'Bandeja Raiz', category: 'Decoração', price: 119.90, description: 'Madeira de tom natural', position: '0% 100%' },
  { id: 5, name: 'Dupla de xícaras Alba', category: 'Mesa', price: 99.90, description: 'Conjunto em cerâmica clara', position: '50% 100%' },
  { id: 6, name: 'Manta Terra', category: 'Têxteis', price: 139.90, description: 'Textura macia em terracota', position: '100% 100%' },
] as const
type Product = (typeof products)[number]
type Line = { product: Product; quantity: number }
const categories = ['Todos', 'Decoração', 'Iluminação', 'Têxteis', 'Mesa'] as const
type Category = (typeof categories)[number]
const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
const photoStyle = (product: Product): CSSProperties => ({ '--shop-photo': `url("${catalogImage}")`, '--shop-position': product.position }) as CSSProperties

export default function ShopDemo() {
  const [category, setCategory] = useState<Category>('Todos')
  const [query, setQuery] = useState('')
  const [cart, setCart] = useState<Line[]>([])
  const [stage, setStage] = useState<'cart' | 'review' | 'completed'>('cart')
  const [announcement, setAnnouncement] = useState('')
  const shopRef = useRef<HTMLDivElement>(null)
  const cartRef = useRef<HTMLElement>(null)
  const count = cart.reduce((sum, line) => sum + line.quantity, 0)
  const total = cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0)
  const productsShown = products.filter(product => (category === 'Todos' || product.category === category) && normalize(`${product.name} ${product.category} ${product.description}`).includes(normalize(query)))

  function updateCart(product: Product, delta: number) {
    if (stage !== 'cart') setStage('cart')
    setCart(previous => {
      if (stage === 'completed' && delta > 0) return [{ product, quantity: 1 }]
      const item = previous.find(line => line.product.id === product.id)
      if (!item) return delta > 0 ? [...previous, { product, quantity: 1 }] : previous
      const quantity = Math.min(99, item.quantity + delta)
      if (quantity <= 0) return previous.filter(line => line.product.id !== product.id)
      return previous.map(line => line.product.id === product.id ? { ...line, quantity } : line)
    })
    setAnnouncement(delta > 0 ? `${product.name} adicionado ao carrinho.` : `Quantidade de ${product.name} atualizada.`)
  }

  function removeItem(product: Product) {
    setCart(previous => previous.filter(line => line.product.id !== product.id))
    if (stage !== 'cart') setStage('cart')
    setAnnouncement(`${product.name} removido do carrinho.`)
  }

  function resetOrder() {
    setCart([])
    setStage('cart')
    setCategory('Todos')
    setQuery('')
    setAnnouncement('Nova compra iniciada.')
    shopRef.current?.focus({ preventScroll: true })
    shopRef.current?.scrollIntoView({ block: 'start' })
  }

  function moveToCart() {
    cartRef.current?.focus({ preventScroll: true })
    cartRef.current?.scrollIntoView({ block: 'start' })
  }

  return (
    <div className="shop-demo">
      <div className="shop-frame">
        <header className="shop-nav">
          <button type="button" className="shop-wordmark" aria-label="Casa Calma, ver coleção" onClick={() => { setCategory('Todos'); setQuery(''); shopRef.current?.scrollIntoView({ block: 'start' }) }}>casa<span>calma.</span></button>
          <nav aria-label="Categorias da loja" className="shop-navlinks">
            {(['Todos', 'Decoração', 'Têxteis', 'Mesa'] as const).map(item => (
              <button key={item} type="button" aria-pressed={category === item} onClick={() => { setCategory(item); setQuery(''); shopRef.current?.scrollIntoView({ block: 'start' }) }}>{item === 'Todos' ? 'Coleção' : item}</button>
            ))}
          </nav>
          <button type="button" className="shop-navcart" onClick={moveToCart}>
            <ShoppingBag size={19} aria-hidden="true" />
            <span>Sacola</span><span className="shop-count">{count}</span>
          </button>
        </header>

        <section className="shop-hero">
          <div className="shop-hero-copy">
            <span className="shop-overline">CASA CALMA · COLEÇÃO ESSENCIAL</span>
            <h1>O conforto mora<br />nos detalhes.</h1>
            <p>Peças para transformar a casa em um lugar de pausa, beleza e pertencimento.</p>
            <button type="button" className="shop-action" onClick={() => { setCategory('Todos'); setQuery(''); shopRef.current?.scrollIntoView({ block: 'start' }) }}>
              Explorar coleção <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
          <div className="shop-hero-display">
            <div className="shop-hero-photo shop-photo" style={photoStyle(products[0])} role="img" aria-label="Vaso de cerâmica bege sobre uma superfície clara" />
            <div className="shop-hero-label"><span>Vaso Horizonte</span><strong>{currency.format(products[0].price)}</strong></div>
          </div>
        </section>

        <div className="shop-catalog" id="shop-catalog" ref={shopRef} tabIndex={-1}>
          <div className="shop-heading">
            <div>
              <h2>Escolha seus essenciais</h2>
              <p>Objetos que tornam seu espaço mais seu.</p>
            </div>
            <label className="shop-search">
              <Search size={19} aria-hidden="true" />
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar produto" aria-label="Buscar produto" type="search" />
              {query && <button type="button" aria-label="Limpar busca" onClick={() => setQuery('')}><X size={16} /></button>}
            </label>
          </div>
          <div className="shop-toolbar">
            <div className="shop-filters" aria-label="Filtrar por categoria">
              {categories.map(item => <button type="button" key={item} className={category === item ? 'shop-filter-active' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
            </div>
            <span className="shop-result-count">{productsShown.length} {productsShown.length === 1 ? 'produto' : 'produtos'}</span>
          </div>

          <div className="shop-layout">
            <section className="shop-grid" aria-label="Produtos disponíveis">
              {productsShown.length === 0 ? <div className="shop-no-results">
                <Search size={32} aria-hidden="true" />
                <h3>Nenhum produto encontrado</h3>
                <p>Experimente outro termo ou categoria.</p>
                <button type="button" className="shop-action" onClick={() => { setQuery(''); setCategory('Todos') }}>Mostrar todos</button>
              </div> : productsShown.map(product => (
                <article key={product.id} className="shop-product">
                  <div className="shop-product-photo shop-photo" style={photoStyle(product)} role="img" aria-label={product.name} />
                  <div className="shop-product-content">
                    <span className="shop-product-category">{product.category}</span>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <div className="shop-product-bottom">
                      <strong>{currency.format(product.price)}</strong>
                      <button type="button" className="shop-add" onClick={() => updateCart(product, 1)} disabled={stage !== 'completed' && cart.some(line => line.product.id === product.id && line.quantity >= 99)} aria-label={`Adicionar ${product.name} ao carrinho`}>
                        <Plus size={18} aria-hidden="true" /><span>Adicionar</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </section>
            <aside className="shop-cart" ref={cartRef} tabIndex={-1} aria-labelledby="shop-cart-title">
              <div className="shop-cart-title">
                <ShoppingBag size={23} aria-hidden="true" />
                <h2 id="shop-cart-title">{stage === 'review' ? 'Revise seu pedido' : stage === 'completed' ? 'Pedido simulado' : 'Minha sacola'}</h2>
                <span>{count}</span>
              </div>

              {stage === 'completed' ? (
                <div className="shop-completed">
                  <span className="shop-confirm-icon"><Check size={27} aria-hidden="true" /></span>
                  <h3>Simulação concluída!</h3>
                  <p>Seu pedido demonstrativo foi preparado. Nenhum pagamento, entrega ou pedido real foi gerado.</p>
                  <div className="shop-completed-total"><span>Itens</span><strong>{count}</strong><span>Total simulado</span><strong>{currency.format(total)}</strong></div>
                  <button type="button" className="shop-action shop-fullwidth" onClick={resetOrder}>Fazer nova simulação <ArrowRight size={18} aria-hidden="true" /></button>
                </div>
              ) : count === 0 ? (
                <div className="shop-empty">
                  <ShoppingBag size={34} strokeWidth={1.3} />
                  <h3>Sua sacola está vazia</h3>
                  <p>Adicione produtos da coleção para começar.</p>
                </div>
              ) : (
                <>
                  {stage === 'review' && <div className="shop-notice"><CheckCircle2 size={17} aria-hidden="true" /> Apenas demonstração, sem cobrança ou envio.</div>}
                  <div className="shop-cart-lines">
                    {cart.map(line => (
                      <div className="shop-cart-line" key={line.product.id}>
                        <div className="shop-cart-photo shop-photo" style={photoStyle(line.product)} role="img" aria-label={line.product.name} />
                        <div className="shop-cart-detail">
                          <h3>{line.product.name}</h3>
                          <p>{currency.format(line.product.price * line.quantity)}</p>
                          {stage === 'cart' ? (
                            <div className="shop-cart-controls">
                              <div className="shop-quantity" aria-label={`Quantidade de ${line.product.name}`}>
                                <button type="button" onClick={() => updateCart(line.product, -1)} aria-label={`Diminuir quantidade de ${line.product.name}`}><Minus size={14} /></button>
                                <span>{line.quantity}</span>
                                <button type="button" onClick={() => updateCart(line.product, 1)} disabled={line.quantity >= 99} aria-label={`Aumentar quantidade de ${line.product.name}`}><Plus size={14} /></button>
                              </div>
                              <button type="button" className="shop-remove" onClick={() => removeItem(line.product)} title="Remover item" aria-label={`Remover ${line.product.name}`}><Trash2 size={15} /></button>
                            </div>
                          ) : <span className="shop-review-quantity">Quantidade: {line.quantity}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="shop-total"><span>Subtotal dos produtos</span><strong>{currency.format(total)}</strong></div>
                  <div className="shop-summary-note">Frete e pagamento não fazem parte desta simulação.</div>
                  {stage === 'cart' ? <button className="shop-action shop-fullwidth" type="button" onClick={() => setStage('review')}>Revisar pedido <ChevronRight size={17} /></button> : (
                    <>
                      <button type="button" className="shop-action shop-fullwidth" onClick={() => { setStage('completed'); setAnnouncement('Pedido simulado com sucesso.') }}>Confirmar simulação <Check size={18} /></button>
                      <button type="button" className="shop-back" onClick={() => setStage('cart')}><ArrowLeft size={16} /> Voltar à sacola</button>
                    </>
                  )}
                  <div className="shop-demo-note"><span>Loja fictícia · valores ilustrativos</span></div>
                </>
              )}
            </aside>
          </div>
        </div>
        <footer className="shop-footer">
          <button type="button" className="shop-wordmark" aria-label="Casa Calma, ver coleção" onClick={() => shopRef.current?.scrollIntoView({ block: 'start' })}>casa<span>calma.</span></button>
          <p>Projeto demonstrativo · Não vende, não cobra e não envia pedidos reais.</p>
        </footer>
      </div>
      <div className="shop-visually-hidden" role="status" aria-live="polite">{announcement}</div>
    </div>
  )
}
