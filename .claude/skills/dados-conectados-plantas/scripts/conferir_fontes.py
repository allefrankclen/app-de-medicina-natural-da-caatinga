#!/usr/bin/env python3
"""Confere na internet as fontes, fotos e nomes científicos do app e grava dados.json (relatório) e dados.js (o app lê).
Uso: python3 ferramentas/conferir_fontes.py   (rode na pasta do app; precisa de node e curl)"""
import json, subprocess, sys, datetime, urllib.parse
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
APP = Path(__file__).resolve().parent.parent
UF = dict(zip(range(1, 28), "AC AL AP AM BA CE DF ES GO MA MS MT MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO".split()))

def pega(url, so_status=False):
    r = subprocess.run(["curl", "-sSL", "-m", "25", "-w", "\n%{http_code}"] + (["-o", "/dev/null", "-r", "0-0"] if so_status else []) + [url], capture_output=True, text=True, errors="replace")
    corpo, _, cod = r.stdout.rpartition("\n")
    return (int(cod or 0), corpo, r.stderr)

def gbif(caminho):
    cod, corpo, _ = pega("https://api.gbif.org/v1/" + caminho)
    return json.loads(corpo) if cod == 200 else None

js = "const fs=require('fs'),r=f=>fs.readFileSync(f,'utf8');console.log(new Function(r('plantas.js')+r('fotos.js')+r('comentarios.js')+r('tracos.js')+r('corte.js')+r('horta.js')+';return JSON.stringify({PLANTAS,FOTOS,VIVAS,COMENTARIOS,CENTROS,TRACOS,CORTES,HORTA})')())"
D = json.loads(subprocess.run(["node", "-e", js], cwd=APP, capture_output=True, text=True, check=True).stdout)
problemas, naover = [], set()

def planta(p):
    n, e = p["nome"], p["especie"]
    m = gbif("species/match?kingdom=Plantae&name=" + urllib.parse.quote(e)) or {}
    k = m.get("usageKey")
    out = {"nome": n, "especie": e, "gbif": k, "aceito": m.get("species"), "situacao": m.get("status")}
    if not k or m.get("matchType") != "EXACT": problemas.append(f"{n}: nome científico sem correspondência exata no GBIF")
    if k:
        q = gbif(f"occurrence/search?taxonKey={k}&country=BR&limit=0&facet=gadmGid&facetLimit=300") or {}
        c = {}
        for f in (q.get("facets") or [{}])[0].get("counts", []):
            g = f["name"]
            if g.startswith("BRA.") and g.count(".") == 1: c[UF.get(int(g[4:].split("_")[0]), g)] = f["count"]
        out |= {"total": q.get("count", 0), "estados": sorted(c.items(), key=lambda x: -x[1])[:5]}
    return out

def foto(a):
    n, tipo, f, lic = a
    o = gbif("occurrence/" + f["url"].rsplit("/", 1)[1])
    if o is None: return problemas.append(f"{n} ({tipo}): registro da foto não respondeu")
    return {"planta": n, "tipo": tipo, "gbif_especie": o.get("species"), "aceito": o.get("acceptedScientificName"), "licencas": sorted({(m.get("license") or "").lower() for m in o.get("media", [])}), "declarada": lic}

def link(u):
    cod, _, err = pega(u, True)
    if cod == 0: naover.add(u.split("/")[2])
    elif cod >= 400: problemas.append(f"link com erro {cod}: {u}")
    return cod

with ThreadPoolExecutor(6) as t:
    plantas = list(t.map(planta, D["PLANTAS"]))
    fotos = [x for x in t.map(foto, [(n, v["tipo"], v, v["lic"]) for n, a in D["VIVAS"].items() for v in a] + [(n, "seco", f, "CC BY 4.0") for n, f in D["FOTOS"].items()]) if x]
    links = {f["url"].split("#")[0] for p in D["PLANTAS"] for f in p["fontes"]} | {c[2] for x in D["COMENTARIOS"].values() for k in ("estudos", "relatos") for c in x[k]} | {c[2] for c in D["CENTROS"]} | {t["confunda"][2] for t in D["TRACOS"].values() if t.get("confunda")} | {f[1].split("#")[0] for c in D["CORTES"].values() for f in c["fontes"]} | {f[1].split("#")[0] for h in [D["HORTA"], *D["HORTA"]["plantas"]] for f in h["fontes"]}
    codigos = list(t.map(link, sorted(links)))
aceitos = {p["nome"]: p["aceito"] for p in plantas}
for f in fotos:
    if f["gbif_especie"] != aceitos[f["planta"]]: problemas.append(f"{f['planta']} ({f['tipo']}): GBIF dá {f['gbif_especie']}, o app espera {aceitos[f['planta']]}")
r = {"conferido": datetime.date.today().isoformat(), "links_ok": sum(200 <= c < 400 for c in codigos), "links": len(codigos), "nao_verificados": sorted(naover), "problemas": sorted(problemas), "plantas": plantas, "fotos": len(fotos)}
(APP / "dados.js").write_text("// Gerado por ferramentas/conferir_fontes.py\nconst DADOS=" + json.dumps({"conferido": r["conferido"], "plantas": {p["nome"]: {k: p.get(k) for k in ("especie", "aceito", "total", "estados")} for p in plantas}}, ensure_ascii=False) + ";\n")
(APP / "dados.json").write_text(json.dumps(r, ensure_ascii=False, indent=1))
print(json.dumps(r, ensure_ascii=False, indent=1)); sys.exit(bool(problemas))
