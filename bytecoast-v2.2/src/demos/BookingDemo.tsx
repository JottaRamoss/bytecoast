import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { CalendarDays, Check, ChevronRight, Clock, RotateCcw, Scissors, Sparkles, UserRound } from 'lucide-react'
import './BookingDemo.css'

const services = [
  { id: 'corte', name: 'Corte de cabelo', description: 'Corte personalizado, lavagem e finalização.', duration: 45, price: 65 },
  { id: 'barba', name: 'Barba premium', description: 'Modelagem, toalha quente e acabamento.', duration: 30, price: 45 },
  { id: 'combo', name: 'Cabelo + barba', description: 'Experiência completa com corte e barba.', duration: 75, price: 95 },
  { id: 'acabamento', name: 'Acabamento', description: 'Renovação do contorno e das linhas do corte.', duration: 20, price: 30 },
] as const

const timeSlots = ['09:00', '09:45', '10:30', '11:15', '13:00', '13:45', '14:30', '15:15', '16:00', '16:45', '17:30', '18:15']
const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const longDate = (date: Date) => date.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })
const weekday = new Intl.DateTimeFormat('pt-BR', { weekday: 'short' })
const dayMonth = new Intl.DateTimeFormat('pt-BR', { month: 'short' })

function futureDays() {
  const today = new Date()
  today.setHours(12, 0, 0, 0)
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today)
    date.setDate(today.getDate() + i + 1)
    return date
  })
}

export default function BookingDemo() {
  const days = useMemo(futureDays, [])
  const [serviceId, setServiceId] = useState<string>('corte')
  const [dayIndex, setDayIndex] = useState(0)
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [confirmation, setConfirmation] = useState(false)
  const [error, setError] = useState('')
  const successHeading = useRef<HTMLHeadingElement>(null)
  useEffect(() => { if (confirmation) successHeading.current?.focus() }, [confirmation])
  const service = services.find(s => s.id === serviceId) ?? services[0]
  const date = days[dayIndex]
  const available = (slot: string, index: number) => {
    const [hour, min] = slot.split(':').map(Number)
    const endsBeforeClosing = hour * 60 + min + service.duration <= 19 * 60
    return endsBeforeClosing && (date.getDate() + index * 3) % 7 !== 0 && (date.getDay() + index) % 6 !== 0
  }

  function selectService(id: string) {
    setServiceId(id)
    setTime('')
    setError('')
  }

  function selectDay(index: number) {
    setDayIndex(index)
    setTime('')
    setError('')
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!time || !timeSlots.some((slot, index) => slot === time && available(slot, index))) {
      setError('Escolha um horário disponível para continuar.')
      document.getElementById('booking-times')?.focus()
      return
    }
    if (!name.trim()) {
      setError('Informe um nome para a simulação.')
      document.getElementById('booking-name')?.focus()
      return
    }
    setError('')
    setConfirmation(true)
  }

  function reset() {
    setServiceId('corte')
    setDayIndex(0)
    setTime('')
    setName('')
    setConfirmation(false)
    setError('')
  }

  return (
    <div className="booking-demo">
      <div className="booking-hero">
        <div className="booking-brand">
          <span className="booking-brand-icon" aria-hidden="true"><Scissors size={25} strokeWidth={1.8}/></span>
          <div><strong>OFÍCIO</strong><span>BARBEARIA</span></div>
        </div>
        <div className="booking-hero-body">
          <div>
            <h1>Seu estilo.<br/><em>Seu horário.</em></h1>
            <p>Escolha seu serviço e reserve um horário que combina com a sua rotina.</p>
          </div>
          <div className="booking-hero-info">
            <div><Clock size={19}/><span>09h – 19h<br/><small>Horários ilustrativos</small></span></div>
            <div><CalendarDays size={19}/><span>Agendamento online<br/><small>Escolha em poucos passos</small></span></div>
          </div>
        </div>
      </div>

      <div className="booking-wrap">
        <p className="booking-demo-notice"><Sparkles size={15}/> Simulação da ByteCoast · Nenhuma reserva real é realizada.</p>

        {confirmation ? (
          <section className="booking-success" aria-live="polite" role="status">
            <div className="booking-success-icon"><Check size={32} strokeWidth={2.5}/></div>
            <h2 tabIndex={-1} ref={successHeading}>Agendamento simulado!</h2>
            <p>Pronto, <bdi style={{ overflowWrap: 'anywhere' }}>{name.trim()}</bdi>. Veja como o fluxo de confirmação do seu cliente poderia funcionar.</p>
            <dl>
              <div><dt>Serviço</dt><dd>{service.name}</dd></div>
              <div><dt>Data e horário</dt><dd>{longDate(date)}, às {time}</dd></div>
              <div><dt>Duração</dt><dd>{service.duration} minutos</dd></div>
              <div><dt>Valor ilustrativo</dt><dd>{money(service.price)}</dd></div>
            </dl>
            <p className="booking-fine-print">Nenhum dado foi enviado ou armazenado. Não existe reserva nem cobrança real.</p>
            <button className="booking-primary booking-restart" type="button" onClick={reset}><RotateCcw size={17}/> Simular novo agendamento</button>
          </section>
        ) : (
          <form className="booking-form" onSubmit={submit}>
            <div className="booking-panels">
              <fieldset className="booking-panel">
                <legend><span className="booking-step">1</span> Escolha o serviço</legend>
                <div className="booking-services">
                  {services.map(item => (
                    <label className="booking-service" key={item.id}>
                      <input name="booking-service" type="radio" value={item.id} checked={serviceId === item.id} onChange={() => selectService(item.id)}/>
                      <span className="booking-service-main">
                        <span className="booking-service-title">{item.name}</span>
                        <span className="booking-service-desc">{item.description}</span>
                        <span className="booking-duration"><Clock size={13}/> {item.duration} min</span>
                      </span>
                      <strong className="booking-service-price">{money(item.price)}</strong>
                      <span className="booking-radio" aria-hidden="true"><Check size={13}/></span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="booking-panel">
                <legend><span className="booking-step">2</span> Data e horário</legend>
                <div className="booking-field-title"><CalendarDays size={17}/> Próximos 7 dias</div>
                <div className="booking-dates" aria-label="Selecione a data">
                  {days.map((day, i) => (
                    <button type="button" className="booking-date" key={day.toString()} aria-pressed={i === dayIndex} aria-label={longDate(day)} onClick={() => selectDay(i)}>
                      <span>{weekday.format(day).replace('.', '')}</span>
                      <strong>{day.getDate()}</strong>
                      <small>{dayMonth.format(day).replace('.', '')}</small>
                    </button>
                  ))}
                </div>
                <h3 id="booking-times" tabIndex={-1} className="booking-field-title booking-time-title"><Clock size={17}/> Horários disponíveis</h3>
                {error && !time && <p className="booking-error" role="alert">{error}</p>}
                <div className="booking-times" aria-labelledby="booking-times">
                  {timeSlots.map((slot, index) => {
                    const enabled = available(slot, index)
                    return <button type="button" key={slot} aria-pressed={time === slot} disabled={!enabled} className="booking-time" onClick={() => { setTime(slot); setError('') }}>{slot}{!enabled && <span className="booking-sr-only"> indisponível</span>}</button>
                  })}
                </div>
                <div className="booking-availability"><span><i/> Disponível</span><span><i/> Indisponível</span></div>
              </fieldset>

              <fieldset className="booking-panel">
                <legend><span className="booking-step">3</span> Seus dados</legend>
                <label className="booking-name-label" htmlFor="booking-name">Nome</label>
                <div className="booking-name-input">
                  <UserRound size={18} aria-hidden="true"/>
                  <input id="booking-name" type="text" value={name} placeholder="Seu primeiro nome" autoComplete="off" maxLength={80} required onChange={event => { setName(event.target.value); setError('') }} />
                </div>
                <p className="booking-input-note">Pode usar um nome fictício. Nenhum dado é enviado.</p>
                {error && time && <p className="booking-error" role="alert">{error}</p>}
              </fieldset>
            </div>
            <aside className="booking-summary">
              <h2>Seu agendamento</h2>
              <p className="booking-summary-caption">Confira a seleção antes de confirmar.</p>
              <div className="booking-summary-service">
                <span className="booking-summary-icon"><Scissors size={22}/></span>
                <div><strong>{service.name}</strong><small>{service.duration} minutos</small></div>
                <b>{money(service.price)}</b>
              </div>
              <dl className="booking-summary-details">
                <div><dt><CalendarDays size={16}/> Data</dt><dd>{longDate(date)}</dd></div>
                <div><dt><Clock size={16}/> Horário</dt><dd>{time || 'A selecionar'}</dd></div>
                <div><dt><UserRound size={16}/> Nome</dt><dd>{name.trim() || 'A preencher'}</dd></div>
              </dl>
              <div className="booking-total"><span>Total estimado</span><strong>{money(service.price)}</strong></div>
              <button className="booking-primary" type="submit">Confirmar simulação <ChevronRight size={18}/></button>
              <p className="booking-fine-print">Ambiente demonstrativo. Sem pagamento ou agendamento verdadeiro.</p>
            </aside>
          </form>
        )}
      </div>
    </div>
  )
}
