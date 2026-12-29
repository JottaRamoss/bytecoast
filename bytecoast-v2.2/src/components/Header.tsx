import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Brand from './Brand'

const links = [
  ['Serviços', '#servicos'],
  ['Projetos', '#projetos'],
  ['Demonstrações', '#demonstracoes'],
  ['Sobre', '#sobre'],
] as const

export default function Header({ motion, onToggleMotion }: { motion: boolean; onToggleMotion: () => void }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(min-width: 961px)')
    const close = () => setOpen(false)
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      close()
      toggle.current?.focus()
    }
    const dismiss = (event: Event) => {
      if (event.target instanceof Element && !event.target.closest('.menu-button, #nav-links')) close()
    }
    desktop.addEventListener('change', close)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    window.addEventListener('keydown', onKey)
    return () => {
      desktop.removeEventListener('change', close)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])
  return (
    <header className="header">
      <nav className="container nav" aria-label="Navegação principal">
        <Brand />
        <button ref={toggle} className="menu-button" aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)} type="button">
          {open ? <X size={21} /> : <Menu size={22} />}
        </button>
        <div id="nav-links" className={`nav-links ${open ? 'nav-open' : ''}`}>
          {links.map(([label, id]) => <a key={id} href={id} onClick={() => setOpen(false)}>{label}</a>)}
          <button className="mobile-motion" type="button" onClick={onToggleMotion} aria-pressed={motion}>{motion ? "Pausar animações" : "Ativar animações"}</button>
          <a className="button button-primary mobile-nav-contact" href="#contato" onClick={() => setOpen(false)}>Solicitar orçamento</a>
        </div>
        <div className="nav-actions">
          <a className="button button-primary nav-contact" href="#contato">Solicitar orçamento</a>
        </div>
      </nav>
    </header>
  )
}
