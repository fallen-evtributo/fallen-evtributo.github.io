# FallenEVTributo — Theme

Theme gótico, melancólico e elegante do Onda Artist Kit, inspirado na atmosfera artística do Evanescence e do rock gótico / metal alternativo dos anos 2000: escuridão profunda atravessada por luzes azuis, névoa, vidro escuro, metal prateado e tipografia serifada refinada.

## Ativação

Em `data/site.json`:

```json
{ "theme": "fallenevtributo" }
```

## Estrutura

```text
themes/fallenevtributo/
├── theme.json     # manifesto (id, name, version, description, themeColor)
├── theme.css      # tokens sobrescritos + refinamentos de componentes
└── README.md      # esta documentação
```

Paleta amostrada do logo da Fallen (ver o guia visual da banda). Fontes auto-hospedadas em `assets/fonts/` (licença SIL OFL, arquivos `OFL-*.txt` ao lado): **Cinzel** nos títulos, **Cormorant Garamond** nos subtítulos e **Inter** no texto. Texturas (névoa, vinheta, brilhos e a estrela de quatro pontas do logo) são feitas com gradients CSS e SVG inline.

## Identidade visual

| Papel | Nome | Cor |
| --- | --- | --- |
| Fundo | Abismo | `#010415` |
| Superfícies | Noite Azul / Cobalto | `#021443` / `#021d72` |
| Bordas, ornamentos | Rosa Azul | `#132f8a` |
| Ação principal (botões) | Azul Asa | `#0953df` |
| Hover e brilho | Contorno Elétrico | `#0c6cf4` |
| Links e foco | Estrela | `#28a7f8` |
| Hover de links | Lua | `#8cc0fb` |
| Texto | Prata Branca | `#fcfcfd` |
| Títulos | Névoa | `#e2e9f9` |
| Selos | Gelo | `#b5caf7` |
| Texto secundário | Prata Azulada | `#9ab1da` |

O azul forte é luz, não letra: Azul Asa e Contorno nunca são usados como cor de texto sobre o fundo escuro.

## O que o tema customiza

- **Tokens** (`:root`): cores, glow, gradientes, fontes, raios, sombras frias, transições lentas e anel de foco azul Estrela;
- **Body**: névoa azulada em duas luzes + vinheta suave (`background-attachment: fixed`);
- **Hero**: gradientes de luz azul, camada de névoa flutuante animada (26s) e fade-in discreto do conteúdo;
- **Navegação**: sublinhado em gradiente azul que desliza no hover/ativo;
- **Botões**: `btn--primary` em Azul Asa com texto prateado e halo elétrico no hover; `btn--ghost` com contorno prateado;
- **Cards**: superfície em gradiente de vidro escuro, fio metálico prateado e brilho azul no hover;
- **Cabeçalho/rodapé/seções**: divisores prateados e fundo em camadas de azul noturno;
- **Badges/chips**: contornos prateados com acentos azuis.

## Acessibilidade e desempenho

- Texto branco sobre Azul Asa nos botões (6,2:1); links em Estrela sobre o fundo (7,7:1);
- Foco visível (`:focus-visible`) em azul espectral sobre fundo escuro;
- `prefers-reduced-motion: reduce` desliga a névoa animada e o fade-in;
- `@media print` remove névoa e brilhos;
- Fontes em `font-display: swap` e só nos pesos usados (~176 KB no total); zero requisições externas; efeitos exclusivamente em `background`/`box-shadow`/`transform` (composites baratos).

## Personalização

- Troque a intensidade dos brilhos ajustando os canais alfa de `--glow-accent` e `--glow-accent-2`;
- Para títulos menos serifados, altere `--font-display` para uma pilha `system-ui`;
- A névoa do hero pode ser removida limpando a regra `.hero::before`;
- O ritmo das animações muda via `fallen-mist` / `fallen-fade-in` (durações) — mantenha o bloco `prefers-reduced-motion` intacto.
