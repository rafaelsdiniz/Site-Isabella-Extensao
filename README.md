# Vagas Vazias

Landing page da ação extensionista "Vagas Vazias", do curso de Psicologia, de conscientização contra a violência à mulher.

## Sobre

O projeto usa a imagem de cadeiras vazias para lembrar as mulheres cujas histórias foram interrompidas pela violência. O site informa com dados sobre feminicídio no Brasil, explica o ciclo da violência e reúne os canais de denúncia e a rede de apoio em Palmas/TO, para incentivar a denúncia e o acolhimento.

## Funcionalidades

- Abertura com a proposta do projeto e atalhos para "pedir ajuda" e "entender o ciclo"
- Seção Sobre a ação extensionista
- Dados sobre feminicídio com contadores animados ao entrar na tela
- Explicação do ciclo da violência (aumento da tensão, ato de violência, lua de mel)
- Canais de ajuda com ligação direta pelo celular (180, 190, 153)
- Rede de apoio em Palmas/TO (DEAM, Casa da Mulher Brasileira, CRAS/CREAS)
- Menu fixo com navegação por seções, responsivo

## Tecnologias

- Next.js 16.2 (App Router) e React 19.2
- TypeScript 5
- Tailwind CSS 4
- ESLint 9

## Como rodar

O projeto usa npm.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de produção
npm start
```

Não há variáveis de ambiente.

## Estrutura

```
app/          layout, página única e estilos globais
components/   menu (navbar) e contador animado (counter)
public/       imagens do site
```

---

Desenvolvido por [Rafael Diniz](https://www.rafaeldiniz.dev).
