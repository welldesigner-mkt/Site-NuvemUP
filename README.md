<div align="center">

<p align="right">
  <strong>🇧🇷 Português</strong> · <a href="./README.en.md">🇺🇸 English Version</a>
</p>

<a href="https://sitenuvemup.netlify.app/" target="_blank" rel="noreferrer">
  <img src="./.github/assets/readme-banner.png" alt="Site NuvemUP — Interface Desktop e Mobile" width="100%" />
</a>

<br />
<br />

# Site NuvemUP | Design Engineer Case Study

**Experiência web e configurador interativo de infraestrutura em nuvem para empresas que operam ERPs sem equipe dedicada de TI.**

<p>
  <a href="https://sitenuvemup.netlify.app/" target="_blank" rel="noreferrer">
    <img src="https://img.shields.io/badge/Ver_P%C3%A1gina_Publicada_%E2%86%97-B5FF7B?style=for-the-badge&logo=netlify&logoColor=070A16" alt="Ver Página Publicada" />
  </a>
  <a href="https://nuvemup.com/" target="_blank" rel="noreferrer">
    <img src="https://img.shields.io/badge/Site_Oficial_(nuvemup.com)_%E2%86%97-00E5FF?style=for-the-badge&logo=googlechrome&logoColor=070A16" alt="Site Oficial NuvemUP" />
  </a>
</p>

<p>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-070A16?style=for-the-badge&logo=react&logoColor=00E5FF" alt="React 19" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.8-070A16?style=for-the-badge&logo=typescript&logoColor=3178C6" alt="TypeScript" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-070A16?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS v4" /></a>
  <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Vite-8-070A16?style=for-the-badge&logo=vite&logoColor=B5FF7B" alt="Vite" /></a>
  <a href="https://motion.dev/"><img src="https://img.shields.io/badge/Motion-12-070A16?style=for-the-badge&logo=framer&logoColor=FFFFFF" alt="Motion" /></a>
  <a href="https://www.figma.com/"><img src="https://img.shields.io/badge/Figma-Design_System-070A16?style=for-the-badge&logo=figma&logoColor=B5FF7B" alt="Figma" /></a>
</p>

<p>
  <a href="#o-produto-e-o-problema">Produto</a> ·
  <a href="#preview-em-execução">Preview</a> ·
  <a href="#do-figma-ao-código">Do Figma ao Código</a> ·
  <a href="#stack--performance">Stack & Performance</a> ·
  <a href="#nota-legal">Nota Legal</a>
</p>

</div>

> **Nota Legal:** Este projeto foi desenvolvido sob contrato de trabalho (CLT) para a Alterdata Software. Todos os direitos patrimoniais, marcas e ativos visuais pertencem à Alterdata Software. A publicação tem finalidade exclusivamente expositiva para demonstração de portfólio de design.

---

## O Produto e o Problema

O **NuvemUp** é uma plataforma de servidores gerenciados em nuvem voltada para escritórios contábeis, comércios e PMEs que precisam rodar seus sistemas de gestão (ERPs) remotamente, sem depender de equipe técnica interna.

**Qual problema a interface resolve:**
- **Elimina o jargão técnico:** traduz especificações de infraestrutura em benefícios operacionais claros (criptografia, certificação ISO 27001, acesso remoto e backup automático).
- **Substitui a incerteza cambial por previsibilidade:** apresenta planos fechados e um **Configurador Interativo em Reais (BRL)** que calcula vCPU, RAM, SSD NVMe, usuários e banco SQL Server em tempo real.
- **Evidencia valor na primeira dobra:** utiliza um comparador interativo *Antes vs. Depois* manipulável por mouse, toque e teclado para contrastar servidor local e nuvem gerenciada.

---

## Preview em Execução

Navegação contínua da landing page, interação com o comparador *Antes vs. Depois* e recálculo instantâneo de preço no configurador de servidores:

<div align="center">
  <img src="./.github/assets/nuvemup-demo.gif" alt="Demonstração em vídeo da navegação, comparador interativo e configurador NuvemUp" width="100%" />
</div>

---

## Do Figma ao Código

A interface foi concebida no **Figma** (Design System, grid de `1440px`, estados de hover e protótipo de fluxos) e traduzida para código de produção mantendo fidelidade milimétrica de tokens, contraste e micro-interações.

<div align="center">
  <img src="./.github/assets/design-to-code.png" alt="Tradução dos tokens de Design System no Figma para componentes React em produção" width="100%" />
</div>

### Paleta de Cores

| Token | Hex | Aplicação na Interface |
| :--- | :--- | :--- |
| **Abyss Navy** | `#070A16` | Plano de fundo principal com alto contraste para leitura prolongada |
| **Surface Navy** | `#0A1128` | Superfícies elevadas, cards de planos, barra fixa e painéis do configurador |
| **Neon Lime** | `#B5FF7B` | Ação primária (CTAs), destaques de título e indicadores ativos |
| **Cyan Pulse** | `#00E5FF` | Gradientes direcionais de hover, controles de memória e realce de bordas |

### Tipografia e Decisões Visuais

- **Família tipográfica única:** fonte **Urbanist** (`400` a `800`) carregada globalmente e mapeada em `@theme` (`--font-sans` e `--font-display`) no `src/index.css`.
- **Piso mínimo de legibilidade (`≥ 14px`):** nenhum rótulo, badge, legenda ou item de formulário fica abaixo de `14px` (`0.875rem`), garantindo conforto visual e evitando zoom automático em dispositivos iOS.
- **Alinhamento numérico (`tabular-nums`):** aplicado em contadores de recursos e valores monetários para impedir saltos de layout durante a manipulação dos sliders.
- **Hero aspect-responsive:** em telas largas (`1440px+`), a altura escala com `lg:h-[clamp(580px,46vw,780px)]` combinada a `object-cover object-top` e máscaras suaves, preservando o enquadramento completo do retrato e o alinhamento à esquerda junto à barra de navegação.
- **Estados de hover e movimento:** cards e botões usam curva `cubic-bezier(0.2, 0.8, 0.2, 1)` (`0.5s`) com preenchimento gradual lime-to-cyan, respeitando `<MotionConfig reducedMotion="user">`.

<div align="center">
  <img src="./.github/assets/configurator-demo.gif" alt="Demonstração interativa do Configurador de Plano Personalizado NuvemUp" width="100%" />
</div>

---

## Stack & Performance

### Tecnologias e Ferramentas

- **Interface & Estado:** React 19 + TypeScript com componentização modular e roteamento leve via query string (`?view=configurador`, `?view=login`).
- **Estilização:** Tailwind CSS v4 (`@tailwindcss/vite`) com tokens semânticos centralizados em `src/index.css`, eliminando CSS duplicado.
- **Animações:** Motion (`motion/react`) configurado para respeitar `prefers-reduced-motion` do sistema operacional.
- **Design & Fluxo:** Design System e prototipação no **Figma**, com motor de precificação e correspondência de catálogo isolado em funções puras testadas via `node:test`.
- **Acessibilidade & Otimização:** suporte a navegação por teclado (`ArrowLeft`/`ArrowRight` no comparador, `Escape` para fechar o menu mobile), limpeza de ativos não utilizados e carregamento otimizado de imagens.

### Estrutura de Pastas

```text
nuvemup-web-experience/
├── .github/
│   ├── assets/                        # Mockups, captura Do Figma ao Código e GIF demo
│   └── workflows/ci.yml               # Pipeline de lint, testes unitários e build
├── public/
│   ├── assets/
│   │   ├── images/                    # Imagens WebP otimizadas e logotipo principal
│   │   └── logos/                     # Logotipos dos sistemas ERP integrados
│   ├── _redirects                     # Regra de fallback SPA para Netlify
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── configurator/              # Subcomponentes do configurador (sliders, resumo, modais)
│   │   ├── Navbar.tsx                 # Barra fixa 1440px e menu mobile acessível
│   │   ├── HeroSection.tsx            # Dobra principal responsiva com máscara gradual
│   │   ├── BenefitsSection.tsx        # Grade de valor e destaque de confiabilidade
│   │   ├── ComparisonSection.tsx      # Slider interativo Antes/Depois (mouse + teclado)
│   │   ├── PlansSection.tsx           # Planos pré-configurados e entrada do configurador
│   │   ├── ServerConfiguratorView.tsx # Orquestração do configurador em BRL e estado na URL
│   │   ├── IntegrationsSection.tsx    # Carrossel contínuo de ERPs integrados
│   │   ├── SecuritySection.tsx        # Bloco de certificações e conformidade ISO 27001
│   │   ├── FaqSection.tsx             # Perguntas frequentes em acordeão acessível
│   │   ├── BottomCtaSection.tsx       # Chamada final de conversão
│   │   ├── ParallaxReveal.tsx         # Primitiva de animação com suporte a reduced motion
│   │   ├── Footer.tsx                 # Rodapé institucional
│   │   └── LoginView.tsx              # Tela de acesso à Área do Cliente
│   ├── data/
│   │   ├── nuvemupContent.ts          # Catálogo, textos e validações
│   │   ├── serverConfigurator.ts      # Motor puro de precificação e correspondência de VMs
│   │   └── nuvemupContent.test.ts     # Testes unitários da lógica de planos e cálculo
│   ├── App.tsx                        # Orquestração de rotas com code splitting (lazy)
│   └── index.css                      # Tokens Tailwind v4 e tipografia Urbanist
├── eslint.config.js                   # Regras ESLint 9 para React e TypeScript
├── LICENSE                            # Termos de propriedade intelectual (Alterdata Software)
├── netlify.toml                       # Configuração de build e redirecionamento SPA
├── README.md                          # Case Study em Português
├── README.en.md                       # Case Study em Inglês
└── package.json
```

### Executando Localmente

```bash
# Instalar dependências
npm install

# Rodar servidor de desenvolvimento (http://localhost:3000)
npm run dev

# Verificar tipagem, rodar testes unitários e gerar build de produção
npm run lint
npm test
npm run build
```

---

## Nota Legal

> **Nota Legal:** Este projeto foi desenvolvido sob contrato de trabalho (CLT) para a Alterdata Software. Todos os direitos patrimoniais, marcas e ativos visuais pertencem à Alterdata Software. A publicação tem finalidade exclusivamente expositiva para demonstração de portfólio de design.

Consulte [`LICENSE`](./LICENSE) para mais informações.
