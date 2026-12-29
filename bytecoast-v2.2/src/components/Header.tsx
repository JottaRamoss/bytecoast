import { useEffect, useState } from 'react'
import { Menu, X, Pause, Play } from 'lucide-react'
import Brand from './Brand'

const links = [
  ['Serviços', '#servicos'],
  ['Projetos', '#projetos'],
  ['Demonstrações', '#demonstracoes'],
  ['Sobre', '#sobre'],
] as const

export default function Header({ motionEnabled, onToggleMotion }: { motionEnabled: boolean; onToggleMotion: () => void }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <header className="header">
      <nav className="container nav" aria-label="Navegação principal">
        <Brand />
        <button className="menu-button" aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)} type="button">
          {open ? <X size={21} /> : <Menu size={22} />}
        </button>
        <div id="nav-links" className={`nav-links ${open ? 'nav-open' : ''}`}>
          {links.map(([label, id]) => <a key={id} href={id} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="button button-primary mobile-nav-contact" href="#contato" onClick={() => setOpen(false)}>Solicitar orçamento</a>
        </div>
        <div className="nav-actions">
          <button
            type="button"
            className="motion-toggle"
            aria-label="Animações"
            aria-pressed={motionEnabled}
            title={motionEnabled ? 'Pausar animações' : 'Ativar animações'}
            onClick={onToggleMotion}
          >
            {motionEnabled ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            <span className="motion-toggle-label">Animações <strong>{motionEnabled ? 'ativas' : 'pausadas'}</strong></span>
          </button>
          <a className="button button-primary nav-contact" href="#contato">Solicitar orçamento</a>
        </div>
      </nav>
    </header>
  )
}
