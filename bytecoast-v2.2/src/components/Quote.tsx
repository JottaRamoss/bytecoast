import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowLeft, Globe, ShoppingBag, Layers, Wrench, Lightbulb, Check, ChevronDown, MessageCircle, RotateCcw } from 'lucide-react'
import { choices, whatsappLink } from '../data/site'
import { estimate, profiles, type Extra } from '../data/quote'
import './Quote.css'

const icons = [Globe, ShoppingBag, Layers, Wrench, Lightbulb]
const hints = ['Apresente sua marca e atraia clientes', 'Venda produtos ou receba pedidos', 'Organize processos e economize tempo', 'Melhore um site existente', 'Conte sua ideia para a equipe']
const steps = ['Tipo de projeto', 'Recursos e prazo', 'Revisão']
const faq = [
  ['Quanto custa um projeto?', 'O valor depende das telas, integrações e funcionalidades. Monte um resumo acima e envie pelo WhatsApp para receber uma proposta com o escopo definido.'],
  ['Quanto tempo leva para ficar pronto?', 'O prazo varia conforme o escopo, a disponibilidade de textos e imagens e as etapas de aprovação. Informe a data desejada para avaliarmos a viabilidade.'],
  ['Posso melhorar um site que já existe?', 'Sim. Escolha “Manutenção de site” e compartilhe o endereço público e as mudanças que você deseja. Não envie senhas.'],
  ['Preciso ter domínio e hospedagem?', 'Você pode iniciar a conversa sem eles. Se já usa algum provedor, avise na conversa para avaliarmos o que pode ser aproveitado.'],
  ['Posso combinar recursos das demonstrações?', 'Sim. Conte quais partes você gostaria de combinar, como uma loja com agendamento e um painel de pedidos. As demonstrações usam dados fictícios.'],
]

export default function Quote() {
  const [step, setStep] = useState(0)
  const panel = useRef<HTMLDivElement>(null)
  function go(next: number) {
    setStep(next)
    requestAnimationFrame(() => {
      panel.current?.focus({ preventScroll: true })
      panel.current?.scrollIntoView({ block: 'start' })
    })
  }
  const [service, setService] = useState<typeof choices[number]>(choices[0])
  const profile = profiles[service]
  const [selected, setSelected] = useState<Extra[]>([])
  const [answer, setAnswer] = useState('')
  const [details, setDetails] = useState('')
  function resetAnswers() {
    setSelected([])
    setAnswer('')
    setDetails('')
    setDeadline('Flexível')
    setSupport('A definir')
  }
  const [support, setSupport] = useState('A definir')
  const [deadline, setDeadline] = useState('Flexível')
  const [floating, setFloating] = useState(false)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const hidden = new Set<Element>()
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) hidden.add(entry.target)
        else hidden.delete(entry.target)
      }
      setFloating(hidden.size === 0)
    })
    document.querySelectorAll('#projetos, #orcamento, #contato, .footer').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  const price = estimate([service, ...selected])
  const summary = [
    profile.question + ' ' + (answer || 'A definir'),
    'Necessidades: ' + (selected.join(', ') || 'A definir'),
    ...(details.trim() ? ['Detalhes: ' + details.trim()] : []),
    'Hospedagem e manutenção: ' + support,
    'Prazo desejado: ' + deadline,
  ]
  const message = whatsappLink(['Olá, ByteCoast! Gostaria de uma proposta.', service, ...summary,
    ...(price ? ['Estimativa inicial: ' + price] : [])].join('\n'))
  return <>
    <section className="section quote" id="orcamento">
      <div className="container">
        <div className="quote-layout">
          <div className="quote-intro">
            <span className="eyebrow">Orçamento sob medida</span>
            <h2>Monte seu projeto.</h2>
            <p>Escolha o que precisa e leve um resumo pronto para a conversa no WhatsApp.</p>
            <ol>{steps.map((name, i) => <li key={name} aria-current={i === step ? 'step' : undefined}>
              <button type="button" disabled={i >= step} onClick={() => go(i)}>
                <span>{i < step ? <Check size={16}/> : i + 1}</span>{name}
              </button>
            </li>)}</ol>
          </div>
          <div className="quote-panel" ref={panel} tabIndex={-1} role="group" aria-label={steps[step]}>
            <div className="quote-progress" aria-live="polite">Etapa {step + 1} de 3</div>
            {step === 0 && <>
              <h3>De que você precisa?</h3>
              <div className="quote-types">{choices.map((name, i) => {
                const Icon = icons[i]
                return <button key={name} type="button" onClick={() => { if (name !== service) resetAnswers(); setService(name); go(1) }}>
                  <Icon size={23}/><span>{name}<small>{hints[i]}</small></span><ArrowRight size={18}/>
                </button>
              })}</div>
            </>}
            {step === 1 && <div className="quote-options">
            <h3>{service}</h3>
            <label>{profile.question}
              <select value={answer} onChange={e => setAnswer(e.target.value)}>
                <option value="">Ainda não sei</option>
                {profile.answers.map(value => <option key={value}>{value}</option>)}
              </select>
            </label>
            <fieldset><legend>{profile.legend}</legend>
              <div className="quote-picks">{profile.extras.map(item =>
                <label key={item}><input type="checkbox" checked={selected.includes(item)}
                  onChange={e => setSelected(e.target.checked ? [...selected, item] : selected.filter(value => value !== item))} />
                  {item}</label>)}</div>
            </fieldset>
            <label>Detalhes opcionais
              <textarea rows={3} maxLength={300} placeholder={profile.hint} value={details}
                onChange={e => setDetails(e.target.value)} />
              <small>Não inclua senhas nem dados pessoais.</small>
            </label>
            <label>Hospedagem e manutenção
              <select value={support} onChange={e => setSupport(e.target.value)}>
                {['A definir', 'Só hospedagem', 'Só manutenção', 'Ambas', 'Não preciso'].map(item => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>Prazo desejado
              <select value={deadline} onChange={e => setDeadline(e.target.value)}>
                {['Flexível', 'Até 30 dias', 'De 1 a 3 meses', 'Mais de 3 meses'].map(item => <option key={item}>{item}</option>)}
              </select>
            </label>
            <div className="quote-controls">
              <button type="button" onClick={() => go(0)}><ArrowLeft size={16}/> Voltar</button>
              <button className="button button-primary" type="button" onClick={() => go(2)}>Revisar projeto <ArrowRight size={16}/></button>
            </div>
          </div>}
          {step === 2 && <div className="quote-result">
            <span className="eyebrow">Resumo do projeto</span>
            <div aria-live="polite">
              <h3>{service}</h3>
              <ul>{summary.map(line => <li key={line}>{line}</li>)}</ul>
              <strong>{price || 'Valor sob consulta'}</strong>
            </div>
            <p>{price && 'Estimativa sem custos recorrentes. '}Ao abrir o WhatsApp, você compartilha as escolhas com a plataforma e pode revisar a mensagem antes de enviar.</p>
            <a className="button button-primary" href={message} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>Pedir proposta pelo WhatsApp</a>
            <div className="quote-controls">
            <button type="button" onClick={() => go(1)}><ArrowLeft size={16}/> Editar</button>
            <button type="button" onClick={() => {
              go(0)
              setService(choices[0])
              resetAnswers()
            }}><RotateCcw size={15}/>Recomeçar</button>
          </div>
          </div>}
          </div>
        </div>
      </div>
    </section>
    <section className="section" id="faq">
      <div className="container quote-grid">
        <div><span className="eyebrow">Perguntas frequentes</span><h2>Antes de começar.</h2></div>
        <div>{faq.map(([question, answer]) => <details key={question}>
          <summary>{question}<ChevronDown size={20}/></summary><p>{answer}</p>
        </details>)}</div>
      </div>
    </section>
    {floating && <a className="quote-float" href={whatsappLink('Olá, ByteCoast! Quero conversar sobre um projeto.')}
      aria-label="Conversar pelo WhatsApp" target="_blank" rel="noopener noreferrer"><MessageCircle size={25}/></a>}
  </>
}
