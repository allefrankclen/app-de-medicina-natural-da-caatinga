---
name: dados-conectados-plantas
description: Mantém os dados do app Plantas da caatinga ligados à internet. Use para sincronização, diário ou lembretes que somem, uso sem conexão, atualizar fontes, conferir links, fotos ou nomes científicos, ou mandar um aviso urgente para quem usa o app.
---

# Dados conectados do app Plantas da caatinga

Há dois tipos de dado, com cuidados diferentes.

## 1. Dados da pessoa (diário, lembretes, favoritas)
Ficam em `data/users/<id>`, privados. Regra: **grave primeiro no aparelho, depois envie**. A cópia do aparelho só sai quando a nuvem confirma. Se as duas diferem, vale a do aparelho, que é a edição mais nova. Ao voltar a conexão, o envio é automático. A tela sempre diz a verdade: "Salvo na sua conta", "Sem internet" ou "Guardado só neste aparelho".

Não mude os nomes `itens`, `quem`, `modo` nem o formato dos itens: isso apagaria o que as pessoas já salvaram.

## 2. Conteúdo do guia
A página não acessa outros sites. Por isso a conferência é feita por fora:
1. Rode `python3 ferramentas/conferir_fontes.py` na pasta do app (cópia em `scripts/`). Ele confere no GBIF o nome científico, a espécie de cada foto e os estados com registro, e testa os links.
2. Leia `problemas` e `nao_verificados` em `dados.json`. Site bloqueado não é site conferido: diga isso.
3. Grave no banco, em `conteudo/estado`: `{conferido, plantas, avisos, fora}`. O app aberto se atualiza sozinho. Só o dono pode gravar ali.

`avisos` serve para alerta urgente: `[{"planta":"Guaco","texto":"..."}]`, ou sem `planta` para todos.

## Cuidado
Dose, alerta e indicação nunca mudam por automação. Só mudam lendo a fonte oficial e com aprovação da pessoa responsável.
