// Exemplares de herbário via GBIF, licença CC BY 4.0. Imagens reduzidas.
const FOTOS={
 "Aroeira-do-sertão": {
  "src": "fotos/aroeira-do-sertao.jpg",
  "acervo": "Royal Botanic Gardens, Kew (Londres)",
  "coletor": "Lemos, J.R.; Matias, P.",
  "url": "https://www.gbif.org/occurrence/4876602863"
 },
 "Alecrim-pimenta": {
  "src": "fotos/alecrim-pimenta.jpg",
  "acervo": "Royal Botanic Gardens, Kew (Londres)",
  "coletor": "Pastore, J.F.B.; Brandao, H.N.; de Olliveira, L.M.",
  "url": "https://www.gbif.org/occurrence/5028735887"
 },
 "Cumaru": {
  "src": "fotos/cumaru.jpg",
  "acervo": "Royal Botanic Gardens, Kew (Londres)",
  "coletor": "Wood, J.R.I.; Williams, B.; Soto, D.",
  "url": "https://www.gbif.org/occurrence/5189786364"
 },
 "Babosa": {
  "src": "fotos/babosa.jpg",
  "acervo": "Royal Botanic Gardens, Kew (Londres)",
  "coletor": "Lambdon, P.W.; Darlow, A.",
  "url": "https://www.gbif.org/occurrence/5060676950"
 },
 "Gengibre": {
  "src": "fotos/gengibre.jpg",
  "acervo": "Royal Botanic Gardens, Kew (Londres)",
  "coletor": "Nordin, N.I.",
  "url": "https://www.gbif.org/occurrence/4607921375"
 },
 "Camomila": {
  "src": "fotos/camomila.jpg",
  "acervo": "Royal Botanic Gardens, Kew (Londres)",
  "coletor": "Cope, T.A.",
  "url": "https://www.gbif.org/occurrence/1051226952"
 },
 "Chambá": {
  "src": "fotos/chamba.jpg",
  "acervo": "Royal Botanic Gardens, Kew (Londres)",
  "coletor": "Projeto Flora Cristalino; Yesilyurt, J.; Gallo, A.; Soares, C.R.A.; Rosa, R.; Marques, E.; Piva, J.H.",
  "url": "https://www.gbif.org/occurrence/912467379"
 },
 "Cajueiro": {
  "src": "fotos/cajueiro.jpg",
  "acervo": "Royal Botanic Gardens, Kew (Londres)",
  "coletor": "Alencar, M.E.",
  "url": "https://www.gbif.org/occurrence/6194772776"
 },
 "Erva-cidreira de arbusto": {
  "src": "fotos/erva-cidreira-de-arbusto.jpg",
  "acervo": "Royal Botanic Gardens, Kew (Londres)",
  "coletor": "Klitgaard, B.B.; Araujo-Murakami, A.; Lazarte, M.; Cuadiay, M.; Rojas, F.",
  "url": "https://www.gbif.org/occurrence/5058343762"
 },
 "Barbatimão": {
  "src": "fotos/barbatimao.jpg",
  "acervo": "Royal Botanic Gardens, Kew (Londres)",
  "coletor": "não informado",
  "url": "https://www.gbif.org/occurrence/4945341028"
 },
 "Guaco": {
  "src": "fotos/guaco.jpg",
  "acervo": "Royal Botanic Gardens, Kew (Londres)",
  "coletor": "Hatschbach, G.G.",
  "url": "https://www.gbif.org/occurrence/912684865"
 },
 "Jucá (pau-ferro)": {
  "src": "fotos/juca.jpg",
  "acervo": "Herbário Vale do São Francisco, UNIVASF",
  "coletor": "A.C.P. Oliveira",
  "url": "https://www.gbif.org/occurrence/4999804879"
 }
};

// Fotos da planta viva, via GBIF. Imagens reduzidas. Guaco: nenhuma foto viva de Mikania laevigata encontrada no GBIF.
const VIVAS={
 "Aroeira-do-sertão": [
  {
   "src": "fotos/viva-aroeira-do-sertao-parte.jpg",
   "tipo": "parte",
   "texto": "Casca por fora. A entrecasca da receita fica por baixo dela.",
   "autor": "Thomaz Ricardo Favreto Sinani",
   "fonte": "iNaturalist",
   "url": "https://www.gbif.org/occurrence/6320432620",
   "lic": "CC BY 4.0",
   "licurl": "https://creativecommons.org/licenses/by/4.0/deed.pt-br"
  },
  {
   "src": "fotos/viva-aroeira-do-sertao-planta.jpg",
   "tipo": "planta",
   "texto": "Folha composta, com folíolos em pares.",
   "autor": "João Arthur Rabello",
   "fonte": "iNaturalist",
   "url": "https://www.gbif.org/occurrence/5062637533",
   "lic": "CC BY 4.0",
   "licurl": "https://creativecommons.org/licenses/by/4.0/deed.pt-br"
  }
 ],
 "Alecrim-pimenta": [
  {
   "src": "fotos/viva-alecrim-pimenta-parte.jpg",
   "tipo": "parte",
   "texto": "Folhas em pares, ásperas, com flor branca miúda. A receita usa a folha seca.",
   "autor": "Matheus Camilo",
   "fonte": "iNaturalist",
   "url": "https://www.gbif.org/occurrence/6952482203",
   "lic": "CC BY-NC 4.0",
   "licurl": "https://creativecommons.org/licenses/by-nc/4.0/deed.pt-br"
  }
 ],
 "Cumaru": [
  {
   "src": "fotos/viva-cumaru-parte.jpg",
   "tipo": "parte",
   "texto": "Casca avermelhada, que solta lâminas finas.",
   "autor": "Thomaz Ricardo Favreto Sinani",
   "fonte": "iNaturalist",
   "url": "https://www.gbif.org/occurrence/4599842075",
   "lic": "CC BY 4.0",
   "licurl": "https://creativecommons.org/licenses/by/4.0/deed.pt-br"
  },
  {
   "src": "fotos/viva-cumaru-planta.jpg",
   "tipo": "planta",
   "texto": "Folhas compostas.",
   "autor": "Thomaz Ricardo Favreto Sinani",
   "fonte": "iNaturalist",
   "url": "https://www.gbif.org/occurrence/4847094387",
   "lic": "CC BY 4.0",
   "licurl": "https://creativecommons.org/licenses/by/4.0/deed.pt-br"
  }
 ],
 "Babosa": [
  {
   "src": "fotos/viva-babosa-parte.jpg",
   "tipo": "parte",
   "texto": "Planta vista de cima: folhas grossas, com dentes na borda. Só o gel transparente de dentro entra na receita.",
   "autor": "Micael Jorge",
   "fonte": "iNaturalist",
   "url": "https://www.gbif.org/occurrence/6480294455",
   "lic": "CC BY 4.0",
   "licurl": "https://creativecommons.org/licenses/by/4.0/deed.pt-br"
  },
  {
   "src": "fotos/viva-babosa-planta.jpg",
   "tipo": "planta",
   "texto": "Flores amarelas em haste alta.",
   "autor": "Vinicius Gerolin Ceballos",
   "fonte": "iNaturalist",
   "url": "https://www.gbif.org/occurrence/6499287726",
   "lic": "CC BY 4.0",
   "licurl": "https://creativecommons.org/licenses/by/4.0/deed.pt-br"
  }
 ],
 "Gengibre": [
  {
   "src": "fotos/viva-gengibre-parte.jpg",
   "tipo": "parte",
   "texto": "Rizoma fresco. A receita usa o rizoma seco e em pó.",
   "autor": "Diogo Luiz",
   "fonte": "iNaturalist",
   "url": "https://www.gbif.org/occurrence/5935336858",
   "lic": "CC BY 4.0",
   "licurl": "https://creativecommons.org/licenses/by/4.0/deed.pt-br"
  },
  {
   "src": "fotos/viva-gengibre-planta.jpg",
   "tipo": "planta",
   "texto": "Folhas compridas e estreitas.",
   "autor": "Rosie Steinberg",
   "fonte": "iNaturalist",
   "url": "https://www.gbif.org/occurrence/4596814211",
   "lic": "CC BY 4.0",
   "licurl": "https://creativecommons.org/licenses/by/4.0/deed.pt-br"
  }
 ],
 "Camomila": [
  {
   "src": "fotos/viva-camomila-parte.jpg",
   "tipo": "parte",
   "texto": "Flor: pétalas brancas e centro amarelo em cone. A receita usa a flor seca.",
   "autor": "Jhonatan Matheus",
   "fonte": "iNaturalist",
   "url": "https://www.gbif.org/occurrence/6352401383",
   "lic": "CC BY 4.0",
   "licurl": "https://creativecommons.org/licenses/by/4.0/deed.pt-br"
  },
  {
   "src": "fotos/viva-camomila-planta.jpg",
   "tipo": "planta",
   "texto": "Planta inteira, com folhas em fios finos.",
   "autor": "Patrícia Mees",
   "fonte": "iNaturalist",
   "url": "https://www.gbif.org/occurrence/6352564120",
   "lic": "CC BY 4.0",
   "licurl": "https://creativecommons.org/licenses/by/4.0/deed.pt-br"
  }
 ],
 "Chambá": [
  {
   "src": "fotos/viva-chamba-parte.jpg",
   "tipo": "parte",
   "texto": "Folhas e ramos, com a flor lilás. A receita usa folhas e ramos secos.",
   "autor": "Alan Prather",
   "fonte": "iNaturalist",
   "url": "https://www.gbif.org/occurrence/4923581480",
   "lic": "CC BY 4.0",
   "licurl": "https://creativecommons.org/licenses/by/4.0/deed.pt-br"
  }
 ],
 "Cajueiro": [
  {
   "src": "fotos/viva-cajueiro-parte.jpg",
   "tipo": "parte",
   "texto": "Casca do tronco, a parte usada na receita.",
   "autor": "Marcio Santos Ferreira",
   "fonte": "iNaturalist",
   "url": "https://www.gbif.org/occurrence/5938204398",
   "lic": "CC BY 4.0",
   "licurl": "https://creativecommons.org/licenses/by/4.0/deed.pt-br"
  },
  {
   "src": "fotos/viva-cajueiro-planta.jpg",
   "tipo": "planta",
   "texto": "Folhas, flores e caju.",
   "autor": "Marcello Mastroianni Albuquerque Araújo",
   "fonte": "iNaturalist",
   "url": "https://www.gbif.org/occurrence/6869340129",
   "lic": "CC BY 4.0",
   "licurl": "https://creativecommons.org/licenses/by/4.0/deed.pt-br"
  }
 ],
 "Erva-cidreira de arbusto": [
  {
   "src": "fotos/viva-erva-cidreira-de-arbusto-parte.jpg",
   "tipo": "parte",
   "texto": "Folha e flor, as partes usadas na receita, depois de secas.",
   "autor": "Fernando",
   "fonte": "iNaturalist",
   "url": "https://www.gbif.org/occurrence/5166779645",
   "lic": "CC BY 4.0",
   "licurl": "https://creativecommons.org/licenses/by/4.0/deed.pt-br"
  },
  {
   "src": "fotos/viva-erva-cidreira-de-arbusto-planta.jpg",
   "tipo": "planta",
   "texto": "Flores lilás junto das folhas.",
   "autor": "Eli",
   "fonte": "iNaturalist",
   "url": "https://www.gbif.org/occurrence/5217115895",
   "lic": "CC BY 4.0",
   "licurl": "https://creativecommons.org/licenses/by/4.0/deed.pt-br"
  }
 ],
 "Jucá (pau-ferro)": [
  {
   "src": "fotos/viva-juca-pau-ferro-parte.jpg",
   "tipo": "parte",
   "texto": "Fruto, a parte da receita. Ele é usado seco e sem sementes.",
   "autor": "Diogo Luiz",
   "fonte": "iNaturalist",
   "url": "https://www.gbif.org/occurrence/5062478613",
   "lic": "CC BY 4.0",
   "licurl": "https://creativecommons.org/licenses/by/4.0/deed.pt-br"
  },
  {
   "src": "fotos/viva-juca-pau-ferro-planta.jpg",
   "tipo": "planta",
   "texto": "Tronco claro, com manchas.",
   "autor": "Eli",
   "fonte": "iNaturalist",
   "url": "https://www.gbif.org/occurrence/5890092692",
   "lic": "CC BY 4.0",
   "licurl": "https://creativecommons.org/licenses/by/4.0/deed.pt-br"
  }
 ],
 "Barbatimão": [
  {
   "src": "fotos/viva-barbatimao-parte.jpg",
   "tipo": "parte",
   "texto": "Casca por fora. A entrecasca da receita fica por baixo dela.",
   "autor": "Wallace Carneiro Almeida",
   "fonte": "iNaturalist",
   "url": "https://www.gbif.org/occurrence/6430865392",
   "lic": "CC BY 4.0",
   "licurl": "https://creativecommons.org/licenses/by/4.0/deed.pt-br"
  },
  {
   "src": "fotos/viva-barbatimao-planta.jpg",
   "tipo": "planta",
   "texto": "Folhas com folíolos arredondados.",
   "autor": "Rodrigo Agostinho",
   "fonte": "Pl@ntNet",
   "url": "https://www.gbif.org/occurrence/5110288856",
   "lic": "CC BY-SA",
   "licurl": "https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br"
  }
 ]
};
FOTOS["Hortelã-pimenta"]={"src": "fotos/hortela-pimenta.jpg", "acervo": "Jardim Botânico do Rio de Janeiro", "coletor": "T. S. Pereira", "url": "https://www.gbif.org/occurrence/1423949913"};
VIVAS["Hortelã-pimenta"]=[{"src": "fotos/viva-hortela-pimenta-parte.jpg", "tipo": "parte", "texto": "Folha com dentes na borda e nervura do meio arroxeada. A receita usa a folha seca.", "autor": "Gabriel Campbell-Martinez", "fonte": "iNaturalist", "url": "https://www.gbif.org/occurrence/6178500380", "lic": "CC BY 4.0", "licurl": "https://creativecommons.org/licenses/by/4.0/deed.pt-br"}, {"src": "fotos/viva-hortela-pimenta-planta.jpg", "tipo": "planta", "texto": "Flores lilases em espiga, na ponta da haste arroxeada.", "autor": "Gabriel Campbell-Martinez", "fonte": "iNaturalist", "url": "https://www.gbif.org/occurrence/6178500380", "lic": "CC BY 4.0", "licurl": "https://creativecommons.org/licenses/by/4.0/deed.pt-br"}];
FOTOS["Espinheira-santa"]={"src": "fotos/espinheira-santa.jpg", "acervo": "Jardim Botânico do Rio de Janeiro", "coletor": "D.A. Rodrigues; L.C. Bernacci; E.G. Fabri", "url": "https://www.gbif.org/occurrence/3068490340"};
