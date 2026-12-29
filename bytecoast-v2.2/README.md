# ByteCoast 2.3

O simulador monta um resumo para o WhatsApp. Em `src/data/quote.ts`, a tabela `prices` aceita o nome exato de cada serviço ou adicional com um par de valores em reais [mínimo, máximo]. Sem todos os preços da seleção, o site mostra “Valor sob consulta”. Prazo e serviços recorrentes entram na mensagem e ficam fora do cálculo.

Site institucional da ByteCoast, desenvolvido em React + Vite + TypeScript + Tailwind CSS. Este pacote contém o projeto completo, com as animações e a galeria de demonstrações. Não altera o site já publicado.

## Executar no Windows (VS Code)

1. Extraia o ZIP e abra a pasta **bytecoast-v2.2** no VS Code.
2. No terminal, execute:

```powershell
npm.cmd ci
npm.cmd run dev
```

Abra a URL que aparecer no terminal, normalmente http://127.0.0.1:5173/. Se outra versão estiver rodando, pare-a com Ctrl+C. O projeto requer Node.js 20.19+ ou 22.12+ conforme o Vite; use uma versão LTS compatível.

## Testes locais

Execute `npm.cmd run build` e depois `npm.cmd test`. Os testes usam o conteúdo de `dist` e o Chrome instalado. Para usar o Edge, defina `$env:BROWSER_CHANNEL = 'msedge'` antes dos testes. A abertura do WhatsApp é simulada.

## Demonstrações interativas

A seção Demonstrações do site leva a quatro modelos:

- Cardápio digital: a demonstração externa já publicada.
- Agendamento online: `?demo=agendamento`
- Loja virtual: `?demo=loja`
- Painel de gestão: `?demo=gestao`

As três novas páginas fazem parte do mesmo projeto. O parâmetro na URL permite abrir diretamente cada uma e compartilhá-la depois da publicação. Durante a execução local, URLs em 127.0.0.1/localhost só funcionam no próprio computador.

Todos os negócios, valores, reservas, pedidos e registros demonstrativos são fictícios. Não há backend, banco de dados, autenticação, pagamento, gravação de dados de clientes ou transações reais nas demonstrações. As interações são simuladas no navegador. O botão de orçamento abre uma mensagem preparada para o WhatsApp da ByteCoast, sem enviar automaticamente.

## Animações

O site acompanha a preferência de redução de movimento do sistema.

## Desenvolvimento

- `src/App.tsx`: composição da página e seleção da demonstração pela URL.
- `src/components/`: seções do institucional, incluindo galeria de demonstrações.
- `src/demos/`: demonstrações e moldura de navegação comum.
- `src/data/demos.ts`: títulos, descrições e rotas dos exemplos.
- `src/data/site.ts`: textos, portfólio, WhatsApp, e-mail e Instagram.
- `src/styles.css`: identidade visual e responsividade.
- `src/motion.css` e `src/hooks/`: animações e preferências.
- `public/assets/`: imagens da marca e demonstrações.

## Preparar para publicar

```powershell
npm.cmd run check
npm.cmd run build
npm.cmd run preview
```

A pasta `dist` é a saída para hospedagem estática. O projeto usa `base: './'` e URLs com parâmetro de consulta, adequados à publicação em subdiretórios, como GitHub Pages. Revise os dados de contato, permissões de uso de marcas e imagens dos projetos e metadados sociais antes de publicar. Não inclua chaves ou credenciais no Git.

Os cases do portfólio são projetos anteriores à criação da ByteCoast; as capas são ilustrativas. O site inclui navegação por teclado e preferência de redução de movimento por padrão. O domínio e a marca ainda precisam de validação definitiva.
