# CONTEXTO TÉCNICO DE ENGENHARIA FRONT-END (SCROLLYTELLING & MUSEU DIGITAL)

## 1. Objetivo do Sistema
Construir uma aplicação web interativa de **scrollytelling** (narrativa guiada por rolagem) e acervo histórico-científico para o **Dia Nacional da Economia Solidária (15 de dezembro)** e a **Rede IF-EcoSol**. O sistema será acessado majoritariamente via dispositivos móveis (via QR Code em materiais de divulgação) e avaliado por corpo docente composto por mestres e doutores, exigindo altíssima fidelidade tipográfica, responsividade, acessibilidade (WCAG AA) e fluidez de animação em 60 fps.

## 2. Stack Principal Recomendada
- **Framework:** Next.js (App Router) com TypeScript para tipagem estrita de entidades históricas, referências bibliográficas e estados de animação.
- **Estilização:** Tailwind CSS combinado com variáveis CSS customizadas (`--color-surface`, `--color-accent`, `--color-ink`) para transições temáticas suaves entre eras/seções.
- **Motor de Animação Guiada por Scroll:** GSAP (`gsap` + `ScrollTrigger`) para linhas do tempo conectadas ao scroll (`scrub`), fixação de cenas (`pin`) e transições de camadas.
- **Micro-interações e Modais:** Motion (`motion/react`, antigo Framer Motion) para transições de cards de acervo, painéis de citação acadêmica e estados de foco.
- **Rolagem Suave:** Lenis (`lenis`) sincronizado ao ticker do GSAP (`gsap.ticker`), garantindo inércia contínua sem conflito com `ScrollTrigger`.
- **Gráficos / Redes / Geovisualização:**
  - `lucide-react` para iconografia limpa.
  - `d3` ou `recharts` / visualização vetorial SVG para redes de cooperação e dados socioeconômicos.
  - `leaflet` (ou mapas vetoriais interativos) para mapeamento territorial/institucional da Rede.

## 3. Requisitos de Engenharia e Desempenho
- **Respeito a Preferências de Movimento:** Todo bloco de animação deve verificar `window.matchMedia('(prefers-reduced-motion: reduce)')` ou `gsap.matchMedia()`, oferecendo transição limpa sem deslocamentos bruscos quando solicitado.
- **Performance em Mobile:** Priorizar propriedades aceleradas por GPU (`transform: translate3d(...)`, `opacity`). Evitar animar `width`, `height`, `top`, `left` ou `box-shadow` em loops de scroll. Utilizar `will-change` apenas durante transições ativas.
- **Rigor Editorial e Citações:** Cada marco histórico, conceito teórico ou dado estatístico exibido na interface deve possuir metadados estruturados de fonte acadêmica/legal (autor, ano, obra/periódico/lei), acessíveis em painéis expansíveis ou notas de rodapé acadêmicas sem poluir a leitura principal.
- **Qualidade de Código:** Código modular, componentes coesos, sem comentários redundantes ou óbvios, e com separação clara entre dados (`src/data/`), lógica de animação (`src/hooks/` ou `src/components/motion/`) e apresentação.
