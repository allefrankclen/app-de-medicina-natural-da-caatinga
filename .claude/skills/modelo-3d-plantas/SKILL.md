---
name: modelo-3d-plantas
description: Cria e melhora os modelos 3D das plantas do app Plantas da caatinga. Use para planta nova em 3D, folha, casca, flor ou fruto mais realista, luz, cor, sombra, ou modelo lento.
---

# Modelos 3D de plantas

Tudo é gerado por código em `modelos3d.js`, com three.js **0.128** (arquivo local, global `THREE`).

## Passo a passo para uma planta nova
1. Junte fotos da espécie certa, com licença. Olhe antes de modelar: filotaxia (folhas em par ou alternadas), forma, borda e nervuras da folha, casca, flor, fruto.
2. Escreva em `P[nome]` usando as peças prontas: `folha`, `tubo`, `tronco`, `pinada`, `bipinada`, `corola`, `capitulo`. Peças repetidas vão em `lote` + `poe` (uma chamada de desenho para centenas de folhas).
3. Dê a cada peça a `parte` certa e registre em `USADAS` a parte da receita. É isso que permite destacar.
4. Se a parte usada fica escondida (entrecasca, gel, rizoma), mostre um corte.
5. Compare lado a lado com a foto e corrija.

## Aparência
- Cor sempre por `K('#hex')`: sem a conversão, sai lavada.
- `luz` deixa a folha acender contra o sol; `verniz` dá brilho a caju, vagem e gel.
- Reflexos vêm de `estudio()`, sem baixar arquivo. Se a folha ficar pálida, reduza `envMapIntensity`.

## Desempenho
Desenhe só quando algo muda. Sombra congelada. Pixel ratio até 2. Ao fechar, libere tudo (`fecha()`).

## Referências
`references/threejs-*.md` (CloudAI-X, licença MIT) são para o three.js r188: `colorSpace`, `Timer` e `three/addons` não existem na 0.128. Use as ideias e adapte os nomes.

O modelo é ilustrativo. Nunca o apresente como prova da espécie.
