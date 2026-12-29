// Every internal demo is a self-contained, simulated business workflow.
export const demos = [
  {
    id: 'agendamento',
    name: 'Agendamento online',
    description: 'Escolha um serviço, confira horários disponíveis e conclua uma reserva simulada.',
    audience: 'Barbearias, estética e serviços',
    linkText: 'Testar agendamento',
    type: 'Sistema de agendamento',
    tone: 'booking',
  },
  {
    id: 'loja',
    name: 'Loja virtual',
    description: 'Explore produtos, monte seu carrinho e simule a finalização de uma compra.',
    audience: 'Lojas e pequenos varejistas',
    linkText: 'Testar loja virtual',
    type: 'E-commerce',
    tone: 'shop',
  },
  {
    id: 'gestao',
    name: 'Painel de gestão',
    description: 'Explore indicadores, filtre registros e experimente a gestão de uma operação.',
    audience: 'Empresas e operações comerciais',
    linkText: 'Testar painel de gestão',
    type: 'Sistema interno',
    tone: 'dashboard',
  },
] as const

export type Demo = typeof demos[number]
export type DemoId = Demo['id']
export const demoHref = (id: DemoId) => `?demo=${id}`
