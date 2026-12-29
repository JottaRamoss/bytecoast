import { useEffect, useState, type FormEvent } from 'react'
import { Instagram, Mail, MessageCircle } from 'lucide-react'
import { choices, site, whatsappLink, type ServiceChoice } from '../data/site'
interface Props { selection: ServiceChoice; onSelect: (selection: ServiceChoice) => void }
export default function Contact({ selection, onSelect }: Props) {
  const [generatedLink, setGeneratedLink] = useState('')
  const [copied, setCopied] = useState(false)
  const [manualCopy, setManualCopy] = useState('')
  useEffect(() => { setGeneratedLink('') }, [selection])

  function edit(event: FormEvent<HTMLFormElement>) {
    setGeneratedLink('')
    const field = event.target
    if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
      field.setCustomValidity('')
    }
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    for (const field of event.currentTarget.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input[required], textarea[required]')) {
      if (!field.value.trim()) {
        field.setCustomValidity('Preencha este campo com mais do que espaços.')
        field.reportValidity()
        return
      }
    }
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const company = String(data.get('company') ?? '').trim()
    const description = String(data.get('description') ?? '').trim()
    const message = [
      'Olá, ByteCoast! Gostaria de conversar sobre um projeto.',
      `Nome: ${name}`, company ? `Empresa: ${company}` : '',
      `Solução: ${selection}`, `Detalhes: ${description}`
    ].filter(Boolean).join('\n')
    const href = whatsappLink(message)
    setGeneratedLink(href)
    setManualCopy('')
    setCopied(false)
    window.open(href, '_blank', 'noopener,noreferrer')
  }
  async function copyLink() {
    const message = new URL(generatedLink).searchParams.get('text') ?? ''
    try {
      await navigator.clipboard.writeText(message)
      setManualCopy('')
      setCopied(true)
    } catch {
      setManualCopy(message)
      setCopied(false)
    }
  }
  return (
    <section className="section contact-section" id="contato">
      <div className="container contact-layout">
        <div className="contact-copy">
          <span className="eyebrow">Vamos conversar</span>
          <h2>O próximo projeto começa aqui.</h2>
          <p>Conte o que você precisa. A partir de uma conversa, definimos a melhor solução, o escopo e o orçamento.</p>
          <div className="contact-links">
            <a href={whatsappLink('Olá, ByteCoast! Gostaria de conversar sobre um projeto.')} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} /> Falar pelo WhatsApp</a>
            <a href={`mailto:${site.email}?subject=Or%C3%A7amento%20ByteCoast`}><Mail size={19} /> <span>{site.email}</span></a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={19} /> {site.instagramHandle}</a>
          </div>
        </div>
        <form className="contact-form" onSubmit={submit} onInput={edit}>
          <div className="form-heading"><h3>Solicite seu orçamento</h3><p>Preencha as informações para preparar sua mensagem.</p></div>
          <div className="form-row">
            <label><span className="field-label">Seu nome <b>*</b></span><input name="name" autoComplete="name" placeholder="Nome completo" required maxLength={100}/></label>
            <label><span className="field-label">Empresa</span><input name="company" autoComplete="organization" placeholder="Nome da empresa" maxLength={120}/></label>
          </div>
          <label><span className="field-label">Qual solução você procura? <b>*</b></span>
            <select name="service" value={selection} onChange={e => onSelect(e.target.value as ServiceChoice)} required>
              <option value="">Selecione uma opção</option>
              {choices.map(choice => <option key={choice}>{choice}</option>)}
            </select>
          </label>
          <label><span className="field-label">Conte sobre o projeto <b>*</b></span><textarea name="description" required maxLength={2000} rows={5} placeholder="O que você precisa desenvolver ou melhorar?" /></label>
          <button type="submit" className="button button-primary button-large form-submit"><MessageCircle size={19}/> Preparar mensagem no WhatsApp</button>
          <p className="form-note">Ao clicar, você compartilha os dados do formulário com o WhatsApp pelo link. Revise a mensagem antes de enviar. Evite incluir dados sensíveis.</p>
          {generatedLink && <div className="form-feedback" role="status">
            <strong>Mensagem preparada.</strong><p>Se o WhatsApp não abriu, <a href={generatedLink} target="_blank" rel="noopener noreferrer">abra novamente</a> ou <button className="text-button" type="button" onClick={copyLink}>{copied ? 'Mensagem copiada' : 'copie o texto'}</button>.</p>
            {manualCopy && <label>Selecione e copie a mensagem manualmente<textarea readOnly value={manualCopy} onFocus={e => e.currentTarget.select()} /></label>}
          </div>}
        </form>
      </div>
    </section>
  )
}
