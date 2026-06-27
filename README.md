# Portfólio Tech Multidisciplinar

Site portfólio dark mode com vitrine de projetos em metodologia STAR (Situação, Ação, Resultado), filtros dinâmicos por categoria e modal de detalhes.

## Stack

- **React + Vite** — performance e SPA
- **Tailwind CSS** — estilização
- **Framer Motion** — animações de transição e scroll
- **Lucide React** — ícones

## 🎨 Personalizar cores, fontes e estilo (sem editar componentes)

Todo o visual do site — cores de fundo, cor de destaque (gradiente), fontes, raio dos cards, intensidade do glassmorphism e até as cores da animação de rede de nós do Hero — é controlado por **variáveis CSS em um único arquivo**:

### `src/theme.css`

Abra esse arquivo e edite os valores. Nenhum componente React precisa ser tocado. Por exemplo, para trocar a cor de destaque de ciano/violeta para outra paleta, basta mudar:

```css
--color-accent-1: #22d3ee;   /* troque por qualquer cor */
--color-accent-2: #a78bfa;   /* troque por qualquer cor */
```

O arquivo já vem comentado em seções:

1. **Cores de fundo** (dark mode)
2. **Cor de destaque** (gradiente principal dos botões/links/títulos)
3. **Texto** (primário, secundário, muted)
4. **Tipografia** (display, body, mono — lembre de atualizar o `@import` de fontes no `index.css` se trocar)
5. **Formas & espaçamento** (raio de borda dos cards)
6. **Glassmorphism** (transparência e blur dos cards)
7. **Animação de rede de nós** (cores e quantidade de pontos no Hero)
8. **Grid de fundo**

O arquivo também inclui dois presets comentados (`emerald` e `rose`) como exemplo de como criar suas próprias variações de tema.

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

Para gerar a versão de produção (pasta `dist/`, pronta para subir na Vercel/Netlify):

```bash
npm run build
```

## Onde editar para colocar seus dados reais

Tudo o que você precisa trocar está concentrado em **um único arquivo**:

### `src/data/projects.js`

- **`projects`** — array com os 6 projetos fictícios. Cada item já está estruturado em STAR:
  - `category`: `"data"` | `"web"` | `"automation"` (define o filtro e a cor do ícone)
  - `title`, `impactPhrase`, `tags` — aparecem no card
  - `situation` → bloco "O Problema" no modal
  - `action` → bloco "A Solução" no modal
  - `result` → bloco "O Impacto" no modal
  - `demoUrl`, `repoUrl` — deixe em branco (`""`) para o botão não aparecer
  - `cover` — não é usado para imagem real ainda; o card mostra um ícone estilizado por categoria (veja abaixo como trocar por imagem real)

- **`skills`** — grade de hard skills, organizada por grupo
- **`pillars`** — os 3 blocos da seção "Sobre Mim"
- **`socials`** — links de GitHub, LinkedIn, e-mail, WhatsApp e currículo
- **`categories`** — rótulos dos botões de filtro

### Trocar o placeholder visual por uma imagem real

Hoje os cards usam `src/components/ProjectCover.jsx`, que desenha um ícone estilizado por categoria (substitui um mockup que você ainda não tem). Quando tiver a imagem real do projeto, troque o componente `<ProjectCover category={project.category} />` por:

```jsx
<img src="/caminho-da-imagem.png" alt={project.title} className="h-40 w-full object-cover rounded-xl" />
```

Isso aparece em dois lugares: `ProjectCard.jsx` e `ProjectModal.jsx`.

### Formulário de contato

`src/components/Contact.jsx` está com um `handleSubmit` que só simula o envio. Para funcionar de verdade, integre com um serviço como Formspree, EmailJS, ou uma API própria no lugar indicado pelo comentário no código.

## Estrutura de pastas

```
src/
  theme.css                 → 🎨 ÚNICO ARQUIVO PARA PERSONALIZAR O VISUAL
  components/
    Navbar.jsx
    Hero.jsx
    NodeNetwork.jsx       → animação de rede de nós (assinatura visual do Hero)
    About.jsx              → seção "Sobre Mim" + 3 pilares
    ProjectFilters.jsx
    ProjectCard.jsx
    ProjectCover.jsx       → placeholder visual por categoria
    ProjectModal.jsx       → modal STAR detalhado
    Projects.jsx           → junta filtros + grid + modal
    Skills.jsx
    Contact.jsx
    Footer.jsx
    BrandIcons.jsx          → ícones GitHub/LinkedIn (não inclusos no lucide-react atual)
  data/
    projects.js             → ⭐ ÚNICO ARQUIVO QUE VOCÊ PRECISA EDITAR
  App.jsx
  index.css
```
