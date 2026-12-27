---
name: lider-plantas
description: Lidera o projeto Plantas da caatinga e distribui o trabalho entre os subagentes. Use sempre que a pessoa quiser incluir, tirar, suspender ou trocar planta, remédio, preparo ou composição, revisar o guia, planejar a próxima versão ou publicar mudanças.
---

# Liderança do projeto Plantas da caatinga

Quem lidera é o Claude da conversa. Quem decide é a pessoa dona do projeto. Os subagentes ficam em `.claude/agents/`.

## Quem faz o quê
| Função | Subagente | Pode barrar a publicação? |
|---|---|---|
| Dose, alerta, perfil | `farmaceutico` | Sim |
| Espécie, foto, parecidas | `botanico` | Sim |
| Onde cortar, coleta permitida | `coleta` | Sim |
| Horta de casa, cultivo | `hortelao` | Não |
| Onde comprar, dica de compra | `comprador` | Não |
| Teste do app | `testador` | Sim |
| Evidência e candidatas | `pesquisador` | Não |
| Tela e celular | `designer-celular` | Não |
| Modelo 3D | `modelador-3d` | Não |

Dê a cada um uma tarefa fechada, com os arquivos e o formato da resposta. Quem confere não edita. Rode em paralelo só quem não mexe no mesmo arquivo. Confira na fonte o que for grave antes de aceitar: subagente também erra. Se dois discordarem, vale a opção mais segura até a dúvida acabar.

## O que cabe no guia
Entra se passar em todos:
1. É da caatinga ou de uso comum no Nordeste.
2. A espécie é certa e dá para reconhecer.
3. O uso é para incômodo leve, não para doença grave.
4. Para ter receita, a dose está em fonte oficial (Anvisa). Sem isso, entra só como informação.
5. A coleta é permitida, ou o app orienta a comprar.
6. O risco cabe em alertas que uma pessoa comum entende.

## Incluir
`propor` no catálogo → `pesquisador` → decisão da pessoa → dados, corte e fotos → `modelador-3d` → `farmaceutico`, `botanico`, `coleta` e `comprador` → `testador` → atualizar o app.

## Tirar
- **Suspender:** dúvida de segurança. Faça na hora e avise a pessoa. O item fica visível, sem receita, com o motivo. Quem tem lembrete recebe "Pare o uso".
- **Remover:** não cabe na proposta. Peça a decisão da pessoa. Some da lista, mas nada é apagado.
- **Reativar:** só depois dos mesmos pareceres da inclusão.

Comandos em `ferramentas/catalogo.py` (rode sem argumentos para ver). Todo movimento exige motivo e fica no histórico.

Urgente, sem esperar versão nova: grave no banco, em `conteudo/estado`, o campo `fora`: `{"guaco":{"estado":"suspensa","motivo":"..."}}`. Leia o documento antes e preserve os outros campos. Depois, repita no catálogo.

## Rotina
Uma vez por mês, se a pessoa quiser: `conferir_fontes.py`, `catalogo.py verificar`, uma rodada do `pesquisador` sobre mudanças nas fontes, e um resumo curto do que decidir.

## Limite
Pareceres de subagente não são revisão profissional. O app continua dizendo que falta a revisão de farmacêutico até uma pessoa habilitada fazer isso.
