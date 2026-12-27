#!/usr/bin/env python3
"""Catálogo do guia: o que entra, o que sai e por quê. Rode na pasta do app (precisa de node).
  python3 ferramentas/catalogo.py verificar                      confere se cada item ativo está completo
  python3 ferramentas/catalogo.py listar                         situação de tudo
  python3 ferramentas/catalogo.py propor "Nome" "por que entrar" registra uma candidata
  python3 ferramentas/catalogo.py suspender|remover|reativar CHAVE "motivo"
CHAVE é a planta (guaco) ou um preparo (guaco-...), como aparece em "listar".
Suspender: continua na lista, sem receita e com o motivo. Remover: some da lista. Nada é apagado, e tudo pode voltar."""
import datetime, json, re, subprocess, sys, unicodedata
from pathlib import Path
APP = Path(__file__).resolve().parent.parent
ARQ = APP / "catalogo.json"
slug = lambda s: re.sub(r"[^a-z0-9]+", "-", "".join(c for c in unicodedata.normalize("NFD", s) if not "\u0300" <= c <= "\u036f").lower())
JS = """const fs=require('fs'),r=f=>fs.readFileSync(f,'utf8');const d=new Function(r('plantas.js')+r('fotos.js')+r('comentarios.js')+r('tracos.js')+r('corte.js')+';return {PLANTAS,FOTOS,VIVAS,COMENTARIOS,TRACOS,CORTES}')();
const w={};new Function('window','THREE','document',r('modelos3d.js'))(w,{Vector3:class{}},{});d.MODELOS=w.Planta3D.nomes;d.USADAS=w.Planta3D.usadas;console.log(JSON.stringify(d))"""
D = json.loads(subprocess.run(["node", "-e", JS], cwd=APP, capture_output=True, text=True, check=True).stdout)
cat = json.loads(ARQ.read_text()) if ARQ.exists() else {"fora": {}, "propostas": {}, "historico": []}
chaves = {}
for p in D["PLANTAS"]:
    chaves[slug(p["nome"])] = p["nome"]
    for r in p["receitas"]: chaves[slug(p["nome"] + "-" + r["nome"])] = f'{p["nome"]}: {r["nome"]}'
hoje = datetime.date.today().isoformat()

def grava(acao, chave, motivo):
    cat["historico"].append({"data": hoje, "acao": acao, "chave": chave, "motivo": motivo})
    ARQ.write_text(json.dumps(cat, ensure_ascii=False, indent=1) + "\n")
    (APP / "catalogo.js").write_text("// Gerado por ferramentas/catalogo.py. Não edite à mão.\nconst CATALOGO=" + json.dumps(cat["fora"], ensure_ascii=False) + ";\n")

def verificar():
    E, A = [], []
    PESSOAS = {"Homem", "Mulher", "Adolescente", "Criança", "Gestante", "Amamentando"}
    if len(chaves) != len(D["PLANTAS"]) + sum(len(p["receitas"]) for p in D["PLANTAS"]): E.append("há dois itens com a mesma chave")
    for p in D["PLANTAS"]:
        n = p["nome"]
        if cat["fora"].get(slug(n), {}).get("estado") == "removida": continue
        for c in ("especie", "parte", "uso", "alertas", "fontes"):
            if not p.get(c): E.append(f"{n}: falta {c}")
        if not p["receitas"] and not p.get("aviso"): E.append(f"{n}: sem receita e sem explicação")
        for r in p["receitas"]:
            k = f'{n}, {r["nome"]}'
            for c in ("ingredientes", "preparo", "dose", "validade", "para", "sint", "tipo"):
                if not r.get(c): E.append(f"{k}: falta {c}")
            if set(r.get("para", [])) - PESSOAS: E.append(f"{k}: perfil desconhecido")
            # um alerta geral de proibição não pode conviver com receita liberada para a mesma pessoa
            for a in p["alertas"]:
                if re.match(r"proibid", a, re.I):
                    for termo, quem in (("gesta", "Gestante"), ("amament", "Amamentando"), ("18 anos", "Adolescente"), ("18 anos", "Criança"), ("12 anos", "Criança")):
                        if termo in a.lower() and quem in r.get("para", []): E.append(f"{k}: liberada para {quem}, mas o alerta proíbe")
        if n not in D["FOTOS"] and not D["VIVAS"].get(n): E.append(f"{n}: sem foto")
        if n not in D["MODELOS"] or n not in D["USADAS"]: E.append(f"{n}: sem modelo 3D ou sem parte usada marcada")
        if p["receitas"] and n not in D["CORTES"]: E.append(f"{n}: tem receita, mas não mostra onde cortar ou colher")
        if n not in D["TRACOS"]: A.append(f"{n}: sem sinais para reconhecer")
        elif not D["TRACOS"][n].get("confunda"): A.append(f"{n}: sem aviso de planta parecida")
        if n not in D["COMENTARIOS"]: A.append(f"{n}: sem estudos e relatos")
        if not D["VIVAS"].get(n): A.append(f"{n}: sem foto da planta viva")
    for k in cat["fora"]:
        if k not in chaves: E.append(f"catálogo cita {k}, que não existe")
    print("ERROS (impedem publicar):", *(E or ["nenhum"]), sep="\n  "); print("PENDÊNCIAS:", *(A or ["nenhuma"]), sep="\n  ")
    sys.exit(bool(E))

a = sys.argv[1:]
if a == ["verificar"]: verificar()
elif a == ["listar"]:
    for k, n in chaves.items(): print(f'{cat["fora"].get(k, {}).get("estado", "ativa"):9} {k}   ({n})')
    for k, v in cat["propostas"].items(): print(f"proposta  {k}   ({v['motivo']})")
elif len(a) == 3 and a[0] == "propor":
    cat["propostas"][slug(a[1])] = {"nome": a[1], "motivo": a[2], "data": hoje}; grava("propor", slug(a[1]), a[2])
elif len(a) == 3 and a[0] in ("suspender", "remover", "reativar") and a[2].strip():
    if a[1] not in chaves: sys.exit(f"Não achei {a[1]}. Veja as chaves em: catalogo.py listar")
    if a[0] == "reativar": cat["fora"].pop(a[1], None)
    else: cat["fora"][a[1]] = {"estado": "suspensa" if a[0] == "suspender" else "removida", "motivo": a[2], "data": hoje}
    grava(a[0], a[1], a[2]); print(a[0], a[1], "ok")
else: sys.exit(__doc__)
