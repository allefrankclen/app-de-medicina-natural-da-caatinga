---
name: caracteristicas-3d-plantas
description: Atribui características aos modelos 3D do app Plantas da caatinga, como pontos para tocar, nomes das partes, cheiro, toque, parte seca, comparação com a foto e plantas parecidas. Use para deixar o 3D mais explicativo, interativo ou útil para reconhecer a planta.
---

# Características nos modelos 3D

O objetivo é a pessoa saber o que procurar na planta de verdade. Cada característica precisa responder "o que eu olho, cheiro ou toco?".

## Onde fica cada coisa
- **Pontos no modelo:** `vista(nome, alvo, distância, texto, ângulo, usada)` em `modelos3d.js`. O texto tem uma ou duas frases. O primeiro ponto é a parte da receita.
- **Toque na planta:** `DE` liga a parte tocada ao ponto que a explica.
- **Parte seca:** `SECA` tem a cor de cada parte. O botão só aparece se a receita usa a parte seca.
- **Cheiro, toque e "Não confunda":** `tracos.js`.

- **Onde cortar:** passos em `corte.js` e marcas em `CORTE`, em `modelos3d.js`. O número do passo é o número da marca, na mesma ordem.

## Região do corte
Toda planta com receita mostra onde cortar, o que usar e o que não tocar. Errar aqui leva a pessoa a usar a parte errada ou a matar a planta.
- Tracejado preto e branco = corte. Amarelo redondo = use. Vermelho quadrado = não corte ou não use. Cor, forma, número e texto dizem a mesma coisa.
- A lista embaixo do modelo repete tudo, para quem não consegue ver o 3D.
- Espécie com corte proibido (aroeira): mostre a camada certa para reconhecer ao comprar, nunca onde cortar.
- Regra sem fonte leva `geral:1`, e o app avisa que falta revisão.

## Regras
- "Não confunda" sempre traz fonte com link e um sinal que separe as duas plantas. É o item que mais evita acidente.
- Cheiro e toque sem fonte ficam marcados no arquivo como "a conferir por botânico". Não invente para preencher.
- Nunca sugira provar a planta, nem tocar em planta que pode ser aroeira-brava.
- No máximo cinco pontos por planta. Rótulos que se sobrepõem somem sozinhos.
- Cada ponto é um botão de 44px que também funciona por teclado.

Referências: `references/threejs-labels.md` e `references/threejs-interaction.md` (CloudAI-X, licença MIT, para three.js r188; adapte à 0.128).

No tronco em corte (`tronco()`), a madeira aparece de -0,55 a 0,20 rad e a entrecasca de 0,20 a 0,95. Já houve rótulo "use" em cima da madeira por errar esse ângulo: sempre olhe a imagem de perto.
