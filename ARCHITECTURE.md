# Arquitetura — Museu Digital: Dia Nacional da Economia Solidária & Rede IF-EcoSol

## 1. Diretriz Estética e Experiência Editorial
- **Conceito:** *Museu Editorial & Arquivo Vivo Amazônico-Brasileiro* — projetado para leitura imersiva em dispositivos móveis via QR Code e inspeção analítica em desktop por pesquisadores, mestres e doutores.
- **Tipografia:** `Newsreader` (títulos, eras e datas históricas), `Source Sans 3` (leitura contínua mobile-first) e `IBM Plex Mono` (catalogação museológica `CAT.XX`, marcos legais e referências ABNT).
- **Sistema Cromático:** Papel de arquivo (`#F6F3EC`), tinta mineral (`#161B18`), acento urucum/terracota (`#9E3B24`), verde seringueira (`#1F513F`), ocre (`#7C4D25`), ardósia acadêmica (`#234B61`) e sala de projeção escura (`#121715`). A variável `--color-era-accent` transiciona suavemente conforme o avanço da linha do tempo.
- **Âncora de Diferenciação:** Sistema de **Ficha Catalográfica Viva** (`CitationBadge` + `ReferenceDrawer`), permitindo inspecionar autor, ano, obra/lei, citação ABNT copiável e nota de rigor documental sem interromper a narrativa.

## 2. Estrutura de Diretórios
```text
src/
├── types/ecosol.ts                  # Contratos TypeScript estritos (fontes, cronologia, acervo, vídeos, rede)
├── data/
│   ├── references.ts                # Catálogo auditado de referências bibliográficas e legislação
│   ├── timeline.ts                  # Eras e marcos históricos (1844–2024)
│   ├── acervo.ts                    # Museu de Conceitos e Práticas
│   └── redeEcosol.ts                # Rede IF-EcoSol, grafo vetorial, slots de vídeo e dados locais de câmpus
├── context/
│   └── ReferenceDrawerContext.tsx   # Estado global acessível do inspetor de fontes acadêmicas
├── hooks/
│   └── useReducedMotionPreference.ts
├── components/
│   ├── motion/SmoothScrollProvider.tsx
│   ├── ui/CitationBadge.tsx
│   ├── ui/ReferenceDrawer.tsx
│   ├── layout/MuseumHeader.tsx
│   ├── layout/MuseumFooter.tsx
│   └── sections/
│       ├── HeroExhibition.tsx
│       ├── ScrollyTimeline.tsx
│       ├── AcervoMuseum.tsx
│       ├── AudiovisualArchive.tsx
│       └── RedeIfEcosolSection.tsx
└── app/
    ├── globals.css
    ├── layout.tsx
    └── page.tsx
```

## 3. Fluxos de Animação e Acessibilidade
- **Rolagem Suave:** `Lenis` (`autoRaf: false`) sincronizado com `gsap.ticker` e `ScrollTrigger.update`, desativado automaticamente quando `prefers-reduced-motion: reduce` estiver ativo ou quando modais/drawers estiverem abertos.
- **Scrollytelling (`GSAP` + `ScrollTrigger`):** Progresso do fio narrativo via `scaleY` acelerado por GPU, transições de entrada em `translate3d` e `opacity`, atualização de era ativa e indicador mobile sticky.
- **Micro-interações (`motion/react`):** `AnimatePresence` para o `ReferenceDrawer`, expansão de fichas do acervo e painel de transcrição audiovisual acessível, com gerenciamento de foco e suporte a `Escape`.
