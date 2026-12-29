export const site = {
  name: 'ByteCoast',
  tagline: 'Engenharia de software para negócios',
  whatsapp: '5521986058367',
  email: 'contato.bytecoast@gmail.com',
  instagram: 'https://www.instagram.com/bytecoast.dev/',
  instagramHandle: '@bytecoast.dev',
  demoUrl: 'https://bytecoast-cardapio-demo.salutianojoao7.chatgpt.site/',
  founder: 'João Gabriel Ramos',
  city: 'Rio de Janeiro, RJ',
} as const

export const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`
export const whatsappLink = (message: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`

export const services = [
  {
    id: 'site',
    title: 'Sites profissionais',
    description: 'Da primeira impressão ao pedido de orçamento. Sites responsivos e landing pages alinhados à identidade do seu negócio.',
    deliverables: ['Landing pages', 'Sites institucionais', 'Catálogos digitais'],
    choice: 'Site profissional',
  },
  {
    id: 'commerce',
    title: 'Lojas virtuais',
    description: 'Uma experiência de compra que organiza seus produtos, facilita escolhas e conecta seu cliente ao pedido.',
    deliverables: ['E-commerce', 'Cardápios digitais', 'Integrações de pagamento'],
    choice: 'E-commerce / cardápio digital',
  },
  {
    id: 'systems',
    title: 'Sistemas e automações',
    description: 'Soluções para organizar processos, centralizar informações e reduzir tarefas repetitivas no dia a dia.',
    deliverables: ['Painéis administrativos', 'Sistemas internos', 'Automações'],
    choice: 'Sistema / automação',
  },
] as const

export const choices = ['Site profissional', 'E-commerce / cardápio digital', 'Sistema / automação', 'Manutenção de site', 'Outro projeto'] as const
export type ServiceChoice = typeof choices[number] | ''

export const projects = [
  {
    id: 'salutiano',
    name: 'Salutiano Joias',
    shortName: 'Salutiano',
    type: 'E-commerce',
    summary: 'Vitrine digital desenvolvida para apresentar joias autorais com organização de catálogo e experiência de compra.',
    details: ['Categorias e filtros de produtos', 'Carrinho e fluxo de checkout', 'Integração de pagamento no escopo do projeto'],
    tone: 'jewelry',
  },
  {
    id: 'ricali',
    name: 'Ricali Salgados',
    shortName: 'Ricali',
    type: 'Cardápio digital',
    summary: 'Catálogo para facilitar a consulta de produtos e o encaminhamento de encomendas pelo WhatsApp.',
    details: ['Cardápio e categorias', 'Filtros e seleção de produtos', 'Carrinho conectado ao fluxo de pedidos'],
    tone: 'food',
  },
  {
    id: 'plenitude',
    name: 'Igreja Plenitude',
    shortName: 'Plenitude',
    type: 'Site institucional e gestão',
    summary: 'Site para organizar informações da comunidade e apresentar sua programação de forma acessível.',
    details: ['Estrutura institucional responsiva', 'Eventos e programação', 'Área administrativa de conteúdo no escopo'],
    tone: 'community',
  },
  {
    id: 'id-pro-digital',
    name: 'ID Pro Digital',
    shortName: 'ID Pro Digital',
    type: 'Projeto selecionado',
    summary: 'Temporariamente fora do ar.',
    details: [],
    tone: 'digital',
  },
] as const

export const process = [
  { title: 'Entender', description: 'Conversamos sobre seu negócio, seus clientes e o problema que precisa ser resolvido.' },
  { title: 'Planejar', description: 'Definimos escopo, proposta, entregas e condições antes de iniciar o desenvolvimento.' },
  { title: 'Desenvolver', description: 'Criamos, implementamos e revisamos a solução com você durante o projeto.' },
  { title: 'Entregar', description: 'Validamos o resultado, organizamos a publicação e combinamos os próximos passos.' },
] as const
