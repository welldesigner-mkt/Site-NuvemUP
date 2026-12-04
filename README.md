# NuvemUP — Landing Page & Configurador de Servidores

> **Nota Legal:** Este projeto foi desenvolvido sob contrato de trabalho (CLT) para a Alterdata Software. Todos os direitos patrimoniais, marcas e ativos visuais pertencem à Alterdata Software. A publicação tem finalidade exclusivamente expositiva para demonstração de portfólio de design.

Aplicação web responsiva para apresentação dos serviços em nuvem da **NuvemUP**, incluindo comparador interativo, configurador de servidor personalizado com cálculo em tempo real, carrinho de máquinas, compartilhamento por URL e portal de login.

## Principais funcionalidades

- **Landing page responsiva** alinhada em grade de `1440px`, tipografia **Urbanist** (mínimo `14px` em todo o site) e animações com suporte a `prefers-reduced-motion`.
- **Comparador interativo (Antes × Depois)** operável por mouse, toque ou teclado (`ArrowLeft` / `ArrowRight`).
- **Configurador de Plano Personalizado** (`/?view=configurador`):
  - Sliders sincronizados de vCPU e RAM (2 a 48 vCPUs / 2 a 512 GB RAM), armazenamento SSD NVMe (60 GB a 2 TB) e usuários simultâneos.
  - Seleção de sistema operacional (Linux Ubuntu / Windows Server) e banco de dados (SQL Express, SQL Standard, PostgreSQL).
  - Cálculo instantâneo em Reais (BRL), presets de servidores, carrinho multi-máquinas e link compartilhável com estado codificado na URL.
- **Portal de Login** (`/?view=login`) com validação de credenciais no formato `Código.nome` e fluxo de recuperação de senha.

## Stack

- **React 19** + **TypeScript**
- **Vite** + **Tailwind CSS v4**
- **Motion** (`motion/react`) + **Lucide Icons**

## Como executar localmente

```bash
# Instalar dependências
npm install

# Rodar servidor de desenvolvimento (http://localhost:3000)
npm run dev

# Verificar tipagem TypeScript
npm run lint

# Executar testes unitários
npm test

# Gerar build de produção em dist/
npm run build
```

## Estrutura do projeto

```text
public/assets/aistudio/   # Imagens, logo e marcas parceiras de ERP
src/
  components/             # Seções da landing page, LoginView e ServerConfiguratorView
  data/                   # Catálogo, regras de preço/validação e testes unitários
  App.tsx                 # Roteamento por query param e scrollspy
  index.css               # Estilos globais e estados de interação
```

## Nota Legal e Direitos Autorais

**Nota Legal:** Este projeto foi desenvolvido sob contrato de trabalho (CLT) para a Alterdata Software. Todos os direitos patrimoniais, marcas e ativos visuais pertencem à Alterdata Software. A publicação tem finalidade exclusivamente expositiva para demonstração de portfólio de design. Veja [LICENSE](./LICENSE) para mais detalhes.
