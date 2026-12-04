<div align="center">

<a href="https://ais-pre-mbdjzjc5uvgvgmwp2vgzee-914270022613.us-east1.run.app" target="_blank" rel="noreferrer">
  <img src="./docs/readme-banner.png" alt="NuvemUp — Interface Desktop e Mobile (1440px Grid & Urbanist Typography)" width="100%" />
</a>

<br />
<br />

# NuvemUp — Design Engineer Case Study

**Infraestrutura em nuvem traduzida para quem não é de TI: do Design System no Figma ao configurador interativo em React 19, TypeScript e Tailwind CSS v4.**

<p>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-070A16?style=for-the-badge&logo=react&logoColor=00E5FF" alt="React 19" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.8-070A16?style=for-the-badge&logo=typescript&logoColor=3178C6" alt="TypeScript" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-070A16?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS v4" /></a>
  <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Vite-6-070A16?style=for-the-badge&logo=vite&logoColor=B5FF7B" alt="Vite" /></a>
  <a href="https://motion.dev/"><img src="https://img.shields.io/badge/Motion-12-070A16?style=for-the-badge&logo=framer&logoColor=FFFFFF" alt="Motion" /></a>
  <a href="https://www.figma.com/"><img src="https://img.shields.io/badge/Figma-Design_System-070A16?style=for-the-badge&logo=figma&logoColor=B5FF7B" alt="Figma" /></a>
</p>

<h3>
  <a href="https://ais-pre-mbdjzjc5uvgvgmwp2vgzee-914270022613.us-east1.run.app" target="_blank" rel="noreferrer"><strong>Acessar Live Demo ↗</strong></a>
</h3>

<p>
  <a href="#sobre-o-projeto">Sobre o Projeto</a> ·
  <a href="#a-ponte-design--código">Design → Código</a> ·
  <a href="#decisões-de-uiux--engenharia">Decisões de UI/UX</a> ·
  <a href="#configurador-interativo">Configurador</a> ·
  <a href="#arquitetura--execução">Arquitetura</a> ·
  <a href="#nota-legal">Nota Legal</a>
</p>

</div>

> **Nota Legal:** Este projeto foi desenvolvido sob contrato de trabalho (CLT) para a Alterdata Software. Todos os direitos patrimoniais, marcas e ativos visuais pertencem à Alterdata Software. A publicação tem finalidade exclusivamente expositiva para demonstração de portfólio de design.

---

## Sobre o Projeto

Pequenas e médias empresas que operam ERPs contábeis e fiscais costumam adiar a migração para a nuvem por três fricções recorrentes: **jargão técnico excessivo**, **precificação imprevisível em dólar** e **medo de indisponibilidade**.

O **NuvemUp** foi projetado para eliminar essas barreiras através de uma experiência direta e verificável:
- **Linguagem orientada ao negócio:** troca de especificações opacas por benefícios tangíveis (criptografia, ISO 27001, acesso remoto e backup automático).
- **Comparativo interativo "Antes vs. Depois":** slider manipulável por ponteiro e teclado que evidencia o ganho operacional frente ao servidor local.
- **Previsibilidade financeira em Reais (BRL):** planos fechados e configurador de servidor customizado sem taxas ocultas ou variação cambial.

---

## A Ponte Design → Código

O objetivo deste repositório é documentar a transição fiel entre o **protótipo no Figma** e a **implementação em produção**, preservando tokens visuais, ritmo tipográfico e micro-interações.

<div align="center">
  <img src="./docs/design-to-code.png" alt="Ponte entre Tokens do Figma e Componentes React em Produção" width="100%" />
</div>

### Mapeamento Figma → Implementação

| Camada do Sistema | Especificação no Figma | Implementação em Código |
| :--- | :--- | :--- |
| **Paleta & Superfícies** | Abyss Navy (`#070A16`), Surface (`#0A1128`), Neon Lime (`#B5FF7B`), Cyan Pulse (`#00E5FF`) | Tokens Tailwind v4 e variáveis semânticas em `src/index.css` |
| **Tipografia & Escala** | Família **Urbanist** (`400–800`), piso legível `≥ 14px` e alinhamento numérico | `@theme` em `src/index.css` com `font-variant-numeric: tabular-nums` nos valores dinâmicos |
| **Grid & Enquadramento** | Container máximo de `1440px`, raios `18px` / `32px` e hero com máscara suave | `max-w-[1440px]` alinhando Navbar e Hero, com `clamp(580px, 46vw, 780px)` |
| **Micro-interações** | Hover expansivo com gradiente lime-to-cyan, transições suaves e feedback tátil | Curva `cubic-bezier(0.2, 0.8, 0.2, 1)` de `0.5s` e `<MotionConfig reducedMotion="user">` |
| **Regras de Precificação** | Catálogo sincronizado entre cards de planos e sliders do configurador | Funções puras testadas (`matchCatalogPlan`, `calculateServerPrice`) em `src/data/nuvemupContent.ts` |

---

## Decisões de UI/UX & Engenharia

1. **Piso tipográfico rigoroso (`≥ 14px`):** todo micro-texto, rótulo de formulário, badge e legenda de rodapé respeita o mínimo de `14px` (`0.875rem`), elevando legibilidade em telas densas e evitando zoom indesejado em iOS.
2. **Hero aspect-responsive para telas ultrawide:** em vez de altura fixa rígida (`min-h-[850px]`) que ampliava e cortava o retrato em monitores `1440px+`, o container usa `lg:h-[clamp(580px,46vw,780px)]` com enquadramento `object-cover object-top` e máscaras direcionais, preservando o sujeito inteiro e a leitura do título à esquerda.
3. **Alinhamento estrutural único (`1440px`):** barra de navegação, título principal, comparador, grade de planos e rodapé compartilham exatamente a mesma borda esquerda e largura máxima, reduzindo ruído visual.
4. **Acessibilidade nativa e redução de movimento:** suporte completo a teclado no comparador (`ArrowLeft`/`ArrowRight`), fechamento via `Escape` no menu mobile, contraste verificado e respeito automático a `prefers-reduced-motion`.
5. **Motor de cálculo desacoplado e testado:** a lógica de correspondência de planos, limites de recursos e cálculo mensal em BRL vive fora da camada React e é validada por suíte em `node:test`.

---

## Configurador Interativo

O configurador de **Plano Personalizado** (`?view=configurador`) traduz sliders contínuos de **vCPU**, **Memória RAM**, **SSD NVMe**, **Usuários**, **Sistema Operacional** e **Banco de Dados SQL Server** em uma estimativa instantânea com suporte a múltiplas máquinas e compartilhamento por URL.

<div align="center">
  <img src="./docs/configurator-preview.png" alt="Configurador Interativo de Servidor NuvemUp em Produção" width="100%" />
</div>

- **Sincronização automática de catálogo:** ao ajustar vCPU e RAM para uma combinação equivalente (ex.: `4 vCPU / 6 GB`), o painel identifica automaticamente o plano base correspondente (`Servidor 5`).
- **Carrinho de múltiplas máquinas:** permite montar ambientes completos (ex.: servidor de aplicação + banco de dados) com cálculo consolidado em tempo real.
- **Estado compartilhável via URL & `localStorage`:** cada configuração pode ser copiada como link direto (`?view=configurador&vcpu=...`) ou retomada entre sessões.

---

## Arquitetura & Execução

### Estrutura do Projeto

```text
nuvemup-landing/
├── docs/                            # Ativos visuais do Case Study no README
│   ├── readme-banner.png            # Mockup Desktop + Mobile (1200x600)
│   ├── design-to-code.png           # Ponte Design System → Componentes
│   └── configurator-preview.png     # Captura do Configurador em produção
├── public/assets/aistudio/          # Imagens de UI e logotipos de ERPs integrados
├── src/
│   ├── components/
│   │   ├── Navbar.tsx               # Navegação responsiva + menu mobile acessível
│   │   ├── HeroSection.tsx          # Hero 1440px com máscara e retrato responsivo
│   │   ├── BenefitsSection.tsx      # Grade de valor + destaque de confiabilidade
│   │   ├── ComparisonSection.tsx    # Slider interativo Antes/Depois
│   │   ├── PlansSection.tsx         # Planos pré-configurados + entrada do configurador
│   │   ├── ServerConfiguratorView.tsx # Configurador customizado, carrinho e URL state
│   │   ├── IntegrationsSection.tsx  # Carrossel de ERPs suportados
│   │   ├── FaqSection.tsx           # Perguntas frequentes em acordeão acessível
│   │   ├── Footer.tsx               # Rodapé institucional
│   │   └── LoginView.tsx            # Acesso à Área do Cliente
│   ├── data/
│   │   ├── nuvemupContent.ts        # Conteúdo, catálogo de planos e motor de cálculo
│   │   └── nuvemupContent.test.ts   # Testes unitários da lógica de planos e preços
│   ├── App.tsx                      # Orquestração de rotas por query string (?view=)
│   └── index.css                    # Tokens Tailwind v4 e tipografia Urbanist
├── LICENSE                          # Aviso de propriedade intelectual Alterdata Software
└── package.json
```

### Rodando Localmente

**Pré-requisitos:** Node.js `>= 20` e npm.

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento (http://localhost:3000)
npm run dev
```

### Scripts de Qualidade e Build

```bash
npm run lint    # Verificação de tipos TypeScript (tsc --noEmit)
npm test        # Testes unitários do motor de planos e precificação (node --test)
npm run build   # Build de produção otimizado em dist/
npm run preview # Pré-visualização local do bundle gerado
```

### Deploy Estático (Vercel, Netlify ou GitHub Pages)

O projeto gera um bundle 100% estático em `dist/` via `npm run build`, pronto para publicação imediata em **Vercel**, **Netlify** ou **GitHub Pages** sem dependência de backend.

---

## Nota Legal

> **Nota Legal:** Este projeto foi desenvolvido sob contrato de trabalho (CLT) para a Alterdata Software. Todos os direitos patrimoniais, marcas e ativos visuais pertencem à Alterdata Software. A publicação tem finalidade exclusivamente expositiva para demonstração de portfólio de design.

Consulte o arquivo [`LICENSE`](./LICENSE) para detalhes sobre restrições de uso e propriedade intelectual.
