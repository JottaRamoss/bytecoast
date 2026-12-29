import { choices } from './site'

export const profiles = {
  'Site profissional': {
    question: 'Qual é o principal objetivo do site?',
    answers: ['Apresentar a empresa', 'Receber pedidos de orçamento', 'Divulgar meu portfólio', 'Promover um lançamento'],
    legend: 'Quais recursos o site precisa ter?',
    extras: ['Formulário de contato', 'Botão de WhatsApp', 'Agendamento online', 'Galeria de projetos', 'Blog', 'Criação de identidade visual'],
    hint: 'Ex.: Quero apresentar meus serviços de arquitetura e captar clientes.'
  },
  'E-commerce / cardápio digital': {
    question: 'Como você quer receber pedidos?',
    answers: ['Loja com checkout online', 'Cardápio com pedidos pelo WhatsApp', 'Catálogo com orçamento', 'Venda online e pelo WhatsApp'],
    legend: 'O que você precisa para vender?',
    extras: ['Pagamento online', 'Carrinho de compras', 'Cálculo de entrega', 'Retirada no local', 'Controle de estoque', 'Cupons de desconto'],
    hint: 'Ex.: Tenho uma pizzaria com 30 sabores e entrego em três bairros.'
  },
  'Sistema / automação': {
    question: 'Qual processo você quer melhorar?',
    answers: ['Atendimento e vendas', 'Pedidos e estoque', 'Rotinas financeiras', 'Tarefas repetitivas', 'Outro processo'],
    legend: 'O que o sistema deve fazer?',
    extras: ['Painel de gestão', 'Relatórios automáticos', 'Área do cliente', 'Permissões por equipe', 'Integração com outros sistemas', 'Alertas automáticos'],
    hint: 'Ex.: Hoje copiamos os pedidos do WhatsApp para uma planilha.'
  },
  'Manutenção de site': {
    question: 'Como está o site hoje?',
    answers: ['Fora do ar', 'Funciona com erros', 'Está lento', 'Funciona, mas precisa de melhorias'],
    legend: 'O que precisa de atenção?',
    extras: ['Correção de erros', 'Velocidade', 'Layout no celular', 'Atualização de conteúdo', 'Formulários', 'Migração de hospedagem'],
    hint: 'Ex.: No celular, o botão de contato não abre. Inclua o endereço público se quiser.'
  },
  'Outro projeto': {
    question: 'Em que ponto está a sua ideia?',
    answers: ['Ainda estou explorando possibilidades', 'Já tenho um escopo', 'Tenho um protótipo', 'Quero evoluir um produto existente'],
    legend: 'Em que podemos ajudar?',
    extras: ['Definição do escopo', 'Protótipo navegável', 'Design de telas', 'Desenvolvimento', 'Integrações', 'Consultoria técnica'],
    hint: 'Ex.: Quero conectar professores e alunos para aulas particulares.'
  }
} as const satisfies Record<typeof choices[number], { question: string; answers: readonly string[]; legend: string; extras: readonly string[]; hint: string }>

export type Extra = typeof profiles[keyof typeof profiles]['extras'][number]
type Item = typeof choices[number] | Extra
type Range = [number, number]

// Valores em reais, por serviço e adicional. Só exibir uma faixa completa.
const prices: Partial<Record<Item, Range>> = {}

export function estimate(items: Item[]) {
  let min = 0
  let max = 0
  for (const item of items) {
    const range = prices[item]
    if (!range || !range.every(Number.isFinite) || range[0] < 0 || range[1] < range[0]) return null
    min += range[0]
    max += range[1]
  }
  const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
  return min === max ? brl.format(min) : brl.format(min) + ' a ' + brl.format(max)
}
