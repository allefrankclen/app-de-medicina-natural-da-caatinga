---
name: celular-plantas
description: Melhora o uso no celular do app Plantas da caatinga. Use em qualquer pedido sobre celular, toque, botões pequenos, menu, rolagem, lentidão, letra pequena, acessibilidade ou tela cortada no app de plantas.
---

# App Plantas da caatinga no celular

## Regras
- Botões com pelo menos 44px. Menu fixo embaixo, ao alcance do polegar.
- Respeite `env(safe-area-inset-*)`. Nada pode rolar a página para o lado em 390px.
- A ficha da planta abre em tela cheia, com endereço próprio (`#planta/nome`), para o botão voltar do Android fechar a ficha e não o app.
- Ao redesenhar, preserve rolagem, foco e receita aberta. Perder o lugar no meio do preparo irrita e causa erro.
- Todo gesto tem botão equivalente (girar, aproximar, afastar).
- Imagens com `width`, `height` e `loading="lazy"`. A biblioteca 3D só carrega ao abrir um modelo.
- Respeite `prefers-reduced-motion`.
- Apagar pede confirmação.

## Limites do lugar onde o app roda
O app é uma página do claude.ai. Aviso com o app fechado só pelo calendário do celular (arquivo .ics ou Google Agenda). Não prometa notificação própria nem uso sem internet a partir do zero.

## Conferir
Teste com Playwright em 390x844 com toque: largura da página, tamanho dos botões, voltar, link direto. Depois peça teste em um aparelho real, porque o simulado não mostra desempenho nem teclado. Para acessibilidade, veja `references/accessibility.md` (licença MIT).
