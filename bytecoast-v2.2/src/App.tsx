import { useRef, useState } from 'react'
import { demos } from './data/demos'
import DemoPage from './demos/DemoPage'
import { useMotion } from './hooks/useMotion'
import { useMotionPreference } from './hooks/useMotionPreference'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Demos from './components/Demos'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'
import Quote from './components/Quote'
import Brand from './components/Brand'
import { site, type ServiceChoice } from './data/site'
function Home() {
  const mainRef = useRef<HTMLElement>(null)
  const motion = useMotionPreference()
  useMotion(mainRef, motion.enabled)
  const [selection, setSelection] = useState<ServiceChoice>('')
  return (
    <>
      <a className="skip-link" href="#inicio">Pular para o conteúdo</a>
      <Header motion={motion.enabled} onToggleMotion={motion.toggle} />
      <main ref={mainRef}>
        <Hero />
        <Services onSelect={setSelection} />
        <Demos />
        <Projects />
        <About />
        <Quote />
        <Contact selection={selection} onSelect={setSelection} />
      </main>
      <footer className="footer">
        <div className="container footer-layout">
          <div><Brand small /><p>{site.tagline}.</p></div>
          <div className="footer-links"><a href="#servicos">Serviços</a><a href="#projetos">Projetos</a><a href="#orcamento">Orçamento</a><a href="#faq">FAQ</a><a href="#contato">Contato</a></div>
          <button type="button" className="footer-motion" onClick={motion.toggle} aria-pressed={motion.enabled}>{motion.enabled ? "Pausar animações" : "Ativar animações"}</button>
          <p className="copyright">© {new Date().getFullYear()} ByteCoast.</p>
        </div>
      </footer>
    </>
  )
}

export default function App() {
  const requested = new URLSearchParams(window.location.search).get('demo')
  const demo = demos.find(item => item.id === requested)
  return demo ? <DemoPage demo={demo} /> : <Home />
}
