import { lazy, Suspense, useEffect } from 'react'
import { ArrowLeft, MessageCircle, Pause, Play } from 'lucide-react'
import Brand from '../components/Brand'
import { useMotionPreference } from '../hooks/useMotionPreference'
import { demos, demoHref, type Demo } from '../data/demos'
import { whatsappLink } from '../data/site'
import './DemoPage.css'

const pages = {
  agendamento: lazy(() => import('./BookingDemo')),
  loja: lazy(() => import('./ShopDemo')),
  gestao: lazy(() => import('./DashboardDemo')),
}

export default function DemoPage({ demo }: { demo: Demo }) {
  const DemoContent = pages[demo.id]
  const motion = useMotionPreference()
  useEffect(() => {
    const previous = document.title
    document.title = `${demo.name} — Demonstração | ByteCoast`
    return () => { document.title = previous }
  }, [demo.name])
  const message = `Olá, ByteCoast! Testei a demonstração de ${demo.name.toLowerCase()} e gostaria de solicitar um orçamento para uma solução semelhante.`
  return (
    <div className="demo-page">
      <a className="skip-link" href="#demo-content">Pular para a demonstração</a>
      <header className="demo-page-header">
        <div className="container demo-page-nav">
          <Brand small href="./#demonstracoes" />
          <a className="demo-back" href="./#demonstracoes" aria-label="Voltar às demonstrações"><ArrowLeft size={17} aria-hidden="true" /> <span>Voltar às demonstrações</span></a>
          <div className="demo-page-actions">
            <button type="button" className="demo-page-motion" onClick={motion.toggle} aria-label="Animações" aria-pressed={motion.enabled} title={motion.enabled ? 'Pausar animações' : 'Ativar animações'}>
              {motion.enabled ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
            </button>
            <a className="button button-primary demo-budget" aria-label="Quero uma solução assim" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} aria-hidden="true" /><span>Quero uma solução assim</span></a>
          </div>
        </div>
      </header>
      <div className="demo-page-notice" role="note">
        <div className="container demo-page-notice-inner">
          <strong>Demonstração interativa</strong>
          <span>Negócio, valores e dados fictícios. Nenhuma reserva, pedido ou pagamento real será realizado.</span>
        </div>
      </div>
      <main id="demo-content" className="demo-page-content">
        <Suspense fallback={<div className="demo-loading" role="status">Carregando demonstração…</div>}>
          <DemoContent />
        </Suspense>
      </main>
      <footer className="demo-page-footer">
        <div className="container">
          <div className="demo-footer-cta">
            <div>
              <h2>Imagine esta solução no seu negócio.</h2>
              <p>Adaptamos a interface e as funcionalidades às necessidades da sua empresa.</p>
            </div>
            <a className="button button-primary" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">Solicitar orçamento <MessageCircle size={17} aria-hidden="true" /></a>
          </div>
          <div className="demo-footer-links">
            <a href="./#demonstracoes"><ArrowLeft size={16} aria-hidden="true" /> Todas as demonstrações</a>
            <div>{demos.filter(item => item.id !== demo.id).map(item => <a key={item.id} href={demoHref(item.id)}>{item.name}</a>)}</div>
          </div>
        </div>
      </footer>
    </div>
  )
}
