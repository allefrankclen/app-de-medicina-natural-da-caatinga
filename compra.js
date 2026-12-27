// Onde comprar e dica de compra. "onde": rótulo do botão e texto da busca no Google Maps. Não indica loja nem marca.
const COMPRA={
 "Aroeira-do-sertão": {
  "onde": [
   [
    "Farmácia de manipulação",
    "farmácia de manipulação"
   ],
   [
    "Ervanaria",
    "ervanaria"
   ]
  ],
  "peca": "Quero entrecasca seca de aroeira-do-sertão, Myracrodruon urundeuva, para cozimento. É a parte de dentro da casca. Não é a aroeira da pimenta-rosa.",
  "confira": [
   "Nome Myracrodruon urundeuva no rótulo",
   "A palavra \"entrecasca\", não só \"casca\"",
   "Pedaços secos, sem mofo",
   "Origem da casca: a árvore já entrou em lista oficial de espécies ameaçadas"
  ],
  "evite": [
   "Rótulo só com \"aroeira\"",
   "Aroeira da pimenta-rosa (Schinus terebinthifolia)",
   "Casca tirada por conta própria: confundir a árvore pode causar alergia"
  ],
  "fontes": [
   [
    "Formulário de Fitoterápicos, 3ª edição: aroeira-do-sertão (página 175 do PDF)",
    "https://bibliotecadigital.anvisa.gov.br/jspui/bitstream/anvisa/21045/3/FFFB3%2010%20jun%202026%20c%20ficha%20e%20capa.pdf#page=175"
   ],
   [
    "Embrapa: aroeira-verdadeira",
    "https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/312989/1/CT0082.pdf"
   ],
   [
    "Embrapa: qualidade em plantas medicinais",
    "https://www.infoteca.cnptia.embrapa.br/bitstream/doc/884897/1/doc162.pdf"
   ]
  ]
 },
 "Alecrim-pimenta": {
  "onde": [
   [
    "Farmácia de manipulação",
    "farmácia de manipulação"
   ],
   [
    "Ervanaria",
    "ervanaria"
   ]
  ],
  "peca": "Quero folha seca de alecrim-pimenta, Lippia sidoides, para tintura de uso externo. Não é o alecrim de cozinha.",
  "confira": [
   "Nome Lippia sidoides ou Lippia origanoides no rótulo",
   "Só folhas secas",
   "Cheiro forte, que lembra orégano"
  ],
  "evite": [
   "Alecrim de cozinha (Salvia rosmarinus ou Rosmarinus officinalis)",
   "Óleo essencial no lugar da folha: é muito mais concentrado"
  ],
  "fontes": [
   [
    "Formulário de Fitoterápicos, 3ª edição: alecrim-pimenta (página 152 do PDF)",
    "https://bibliotecadigital.anvisa.gov.br/jspui/bitstream/anvisa/21045/3/FFFB3%2010%20jun%202026%20c%20ficha%20e%20capa.pdf#page=152"
   ]
  ]
 },
 "Babosa": {
  "onde": [
   [
    "Feira ou hortifrúti",
    "hortifruti feira livre"
   ],
   [
    "Viveiro de plantas",
    "viveiro de plantas medicinais"
   ]
  ],
  "peca": "Quero uma folha fresca e inteira de babosa, Aloe vera, sem agrotóxico, para usar o gel na pele.",
  "confira": [
   "Nome Aloe vera ou Aloe barbadensis",
   "Folha firme, inteira e fresca",
   "Cultivo sem agrotóxico: pergunte"
  ],
  "evite": [
   "Folha cortada há dias, mole ou escura",
   "Suco, bebida ou cápsula de babosa: não é para beber nem comer",
   "Planta de enfeite sem nome ou tratada com veneno"
  ],
  "fontes": [
   [
    "Formulário de Fitoterápicos, 3ª edição: babosa (página 55 do PDF)",
    "https://bibliotecadigital.anvisa.gov.br/jspui/bitstream/anvisa/21045/3/FFFB3%2010%20jun%202026%20c%20ficha%20e%20capa.pdf#page=55"
   ],
   [
    "Anvisa: cartilha de fitoterápicos e plantas medicinais",
    "https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/medicamentos/publicacoes-sobre-medicamentos/orientacoes-sobre-o-uso-de-fitoterapicos-e-plantas-medicinais.pdf/@@display-file/file"
   ],
   [
    "Anvisa: informe sobre babosa em alimentos",
    "https://www.gov.br/anvisa/pt-br/assuntos/alimentos/informes-anexos/48de2012/arquivos/10335json-file-1/@@display-file/file"
   ]
  ]
 },
 "Gengibre": {
  "onde": [
   [
    "Ervanaria",
    "ervanaria"
   ],
   [
    "Farmácia de manipulação",
    "farmácia de manipulação"
   ]
  ],
  "peca": "Quero gengibre seco em pó, puro, Zingiber officinale, para chá.",
  "confira": [
   "Nome Zingiber officinale no rótulo",
   "Ingrediente único: gengibre",
   "Pó seco e solto, com cheiro ardido"
  ],
  "evite": [
   "Mistura com açúcar, cúrcuma ou outros pós",
   "Raiz fresca: a dose da receita é do pó seco",
   "Pó com grumos ou cheiro de mofo"
  ],
  "fontes": [
   [
    "Formulário de Fitoterápicos, 3ª edição: gengibre (página 257 do PDF)",
    "https://bibliotecadigital.anvisa.gov.br/jspui/bitstream/anvisa/21045/3/FFFB3%2010%20jun%202026%20c%20ficha%20e%20capa.pdf#page=257"
   ]
  ]
 },
 "Camomila": {
  "onde": [
   [
    "Ervanaria",
    "ervanaria"
   ],
   [
    "Farmácia de manipulação",
    "farmácia de manipulação"
   ]
  ],
  "peca": "Quero flor seca de camomila, Matricaria chamomilla, para chá.",
  "confira": [
   "Nome Matricaria chamomilla, Matricaria recutita ou Chamomilla recutita",
   "Flores inteiras, com miolo amarelo",
   "Cheiro doce",
   "Sem insetos, pó ou excesso de talos"
  ],
  "evite": [
   "Pacote com flores esfareladas e muito talo",
   "Mistura de chás"
  ],
  "fontes": [
   [
    "Formulário de Fitoterápicos, 3ª edição: camomila (página 157 do PDF)",
    "https://bibliotecadigital.anvisa.gov.br/jspui/bitstream/anvisa/21045/3/FFFB3%2010%20jun%202026%20c%20ficha%20e%20capa.pdf#page=157"
   ],
   [
    "Embrapa: qualidade em plantas medicinais",
    "https://www.infoteca.cnptia.embrapa.br/bitstream/doc/884897/1/doc162.pdf"
   ]
  ]
 },
 "Espinheira-santa": {
  "onde": [
   [
    "Farmácia de manipulação",
    "farmácia de manipulação"
   ],
   [
    "Ervanaria",
    "ervanaria"
   ]
  ],
  "peca": "Quero folha seca e picada de espinheira-santa, Monteverdia ilicifolia, antes chamada Maytenus ilicifolia, para cozimento.",
  "confira": [
   "Nome Monteverdia ilicifolia ou Maytenus ilicifolia",
   "Lote e fornecedor: pergunte se há laudo de identificação",
   "Só folha, sem talos grossos nem manchas"
  ],
  "evite": [
   "Sorocea bonplandii, Zollernia ilicifolia ou Maytenus aquifolium no lugar dela",
   "Confiar só no espinho da folha: outras plantas também têm",
   "Folha picada a granel, sem nome científico"
  ],
  "fontes": [
   [
    "Formulário de Fitoterápicos, 3ª edição: espinheira-santa (página 172 do PDF)",
    "https://bibliotecadigital.anvisa.gov.br/jspui/bitstream/anvisa/21045/3/FFFB3%2010%20jun%202026%20c%20ficha%20e%20capa.pdf#page=172"
   ],
   [
    "Embrapa e Emater: cultivo e beneficiamento da espinheira-santa",
    "https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/574586/1/FL1853.pdf"
   ]
  ]
 },
 "Hortelã-pimenta": {
  "onde": [
   [
    "Ervanaria",
    "ervanaria"
   ],
   [
    "Farmácia de manipulação",
    "farmácia de manipulação"
   ]
  ],
  "peca": "Quero folha seca e picada de hortelã-pimenta, Mentha piperita, para chá.",
  "confira": [
   "Nome Mentha × piperita no rótulo",
   "Só folhas, com poucos talos",
   "Cheiro forte de menta"
  ],
  "evite": [
   "Rótulo só com \"hortelã\" ou \"menta\"",
   "Óleo essencial ou bala de menta no lugar da folha"
  ],
  "fontes": [
   [
    "Formulário de Fitoterápicos, 3ª edição: hortelã-pimenta (página 163 do PDF)",
    "https://bibliotecadigital.anvisa.gov.br/jspui/bitstream/anvisa/21045/3/FFFB3%2010%20jun%202026%20c%20ficha%20e%20capa.pdf#page=163"
   ],
   [
    "Embrapa: hortelã-pimenta",
    "https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/984010/1/folderhortelapimenta.pdf"
   ]
  ]
 },
 "Chambá": {
  "onde": [
   [
    "Farmácia de manipulação",
    "farmácia de manipulação"
   ],
   [
    "Ervanaria",
    "ervanaria"
   ]
  ],
  "peca": "Quero folhas e ramos secos e picados de chambá, Justicia pectoralis, para chá.",
  "confira": [
   "Nome Justicia pectoralis no rótulo",
   "Planta bem seca, sem umidade no pacote",
   "Nenhum sinal ou cheiro de mofo"
  ],
  "evite": [
   "Planta mofada ou mal seca: pode causar hemorragia",
   "Rótulo só com \"anador\": outra planta usa esse nome"
  ],
  "fontes": [
   [
    "Formulário de Fitoterápicos, 3ª edição: chambá (página 140 do PDF)",
    "https://bibliotecadigital.anvisa.gov.br/jspui/bitstream/anvisa/21045/3/FFFB3%2010%20jun%202026%20c%20ficha%20e%20capa.pdf#page=140"
   ]
  ]
 },
 "Cajueiro": {
  "onde": [
   [
    "Farmácia de manipulação",
    "farmácia de manipulação"
   ],
   [
    "Ervanaria",
    "ervanaria"
   ]
  ],
  "peca": "Quero casca seca e picada do tronco do cajueiro, Anacardium occidentale, para cozimento. Não é a casca da castanha.",
  "confira": [
   "Nome Anacardium occidentale no rótulo",
   "Escrito que é casca da árvore",
   "Pedaços secos, sem mofo"
  ],
  "evite": [
   "Casca ou óleo da castanha: queima a pele",
   "Folha de cajueiro no lugar da casca"
  ],
  "fontes": [
   [
    "Formulário de Fitoterápicos, 3ª edição: cajueiro (página 63 do PDF)",
    "https://bibliotecadigital.anvisa.gov.br/jspui/bitstream/anvisa/21045/3/FFFB3%2010%20jun%202026%20c%20ficha%20e%20capa.pdf#page=63"
   ]
  ]
 },
 "Erva-cidreira de arbusto": {
  "onde": [
   [
    "Farmácia de manipulação",
    "farmácia de manipulação"
   ],
   [
    "Ervanaria",
    "ervanaria"
   ]
  ],
  "peca": "Quero folha e flor secas de erva-cidreira de arbusto, Lippia alba, para chá. Não é melissa nem capim-limão.",
  "confira": [
   "Nome Lippia alba no rótulo",
   "Folha e flor secas",
   "Cheiro que lembra limão"
  ],
  "evite": [
   "Melissa officinalis ou capim-limão (Cymbopogon citratus)",
   "Rótulo só com \"erva-cidreira\""
  ],
  "fontes": [
   [
    "Formulário de Fitoterápicos, 3ª edição: erva-cidreira de arbusto (página 150 do PDF)",
    "https://bibliotecadigital.anvisa.gov.br/jspui/bitstream/anvisa/21045/3/FFFB3%2010%20jun%202026%20c%20ficha%20e%20capa.pdf#page=150"
   ]
  ]
 },
 "Jucá (pau-ferro)": {
  "onde": [
   [
    "Farmácia de manipulação",
    "farmácia de manipulação"
   ]
  ],
  "peca": "Vocês fazem o creme de jucá do Formulário de Fitoterápicos da Anvisa? Leva 10 mL de extrato glicólico do fruto de Libidibia ferrea em 100 g de creme base.",
  "confira": [
   "Nome Libidibia ferrea ou Caesalpinia ferrea",
   "Extrato feito do fruto, sem sementes",
   "Rótulo da farmácia com lote, validade e modo de guardar"
  ],
  "evite": [
   "Vagem ou casca solta para fazer o creme em casa",
   "Creme sem rótulo"
  ],
  "fontes": [
   [
    "Formulário de Fitoterápicos, 3ª edição: jucá (página 148 do PDF)",
    "https://bibliotecadigital.anvisa.gov.br/jspui/bitstream/anvisa/21045/3/FFFB3%2010%20jun%202026%20c%20ficha%20e%20capa.pdf#page=148"
   ],
   [
    "Anvisa: cartilha de fitoterápicos e plantas medicinais",
    "https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/medicamentos/publicacoes-sobre-medicamentos/orientacoes-sobre-o-uso-de-fitoterapicos-e-plantas-medicinais.pdf/@@display-file/file"
   ]
  ]
 },
 "Barbatimão": {
  "onde": [
   [
    "Farmácia de manipulação",
    "farmácia de manipulação"
   ],
   [
    "Ervanaria",
    "ervanaria"
   ]
  ],
  "peca": "Quero entrecasca de galho de barbatimão, seca e em pó, Stryphnodendron adstringens, para bochecho. E a pomada, vocês fazem pelo Formulário de Fitoterápicos da Anvisa?",
  "confira": [
   "Nome Stryphnodendron adstringens no rótulo",
   "Escrito \"entrecasca\", e de galho: pergunte",
   "Pó seco, sem mofo",
   "Pomada só de farmácia de manipulação, com lote e validade"
  ],
  "evite": [
   "Falso barbatimão ou faveira (Dimorphandra mollis)",
   "Casca sem origem: a coleta sem cuidado ameaça a árvore",
   "Pomada caseira"
  ],
  "fontes": [
   [
    "Formulário de Fitoterápicos, 3ª edição: barbatimão (página 229 do PDF)",
    "https://bibliotecadigital.anvisa.gov.br/jspui/bitstream/anvisa/21045/3/FFFB3%2010%20jun%202026%20c%20ficha%20e%20capa.pdf#page=229"
   ],
   [
    "Embrapa: barbatimão, Plantas para o Futuro",
    "https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1144711/1/Plantas-para-o-Futuro-Norte-1089-1095.pdf"
   ]
  ]
 },
 "Guaco": {
  "onde": [
   [
    "Farmácia de manipulação",
    "farmácia de manipulação"
   ],
   [
    "Ervanaria",
    "ervanaria"
   ]
  ],
  "peca": "Quero folha seca e picada de guaco, Mikania laevigata, para cozimento. E o xarope, vocês fazem pelo Formulário de Fitoterápicos da Anvisa?",
  "confira": [
   "Nome Mikania laevigata no rótulo",
   "Só folhas secas, sem mofo",
   "Xarope só de farmácia, com lote e validade"
  ],
  "evite": [
   "Rótulo só com \"guaco\": a Mikania glomerata leva o mesmo nome",
   "Xarope caseiro ou sem rótulo",
   "Xarope com mel ou outras plantas: não é o da receita"
  ],
  "fontes": [
   [
    "Formulário de Fitoterápicos, 3ª edição: guaco (página 169 do PDF)",
    "https://bibliotecadigital.anvisa.gov.br/jspui/bitstream/anvisa/21045/3/FFFB3%2010%20jun%202026%20c%20ficha%20e%20capa.pdf#page=169"
   ],
   [
    "Ministério da Saúde: monografia do guaco",
    "https://www.gov.br/saude/pt-br/composicao/sectics/plantas-medicinais-e-fitoterapicos/ppnpmf/arquivos/2016/MonografiaMikania.pdf"
   ]
  ]
 },
 "_geral": {
  "confira": [
   "Compre em farmácia ou ervanaria. Planta seca deve vir embalada e com o nome científico",
   "Rótulo com a parte da planta, lote, validade e contato da empresa",
   "Pacote fechado, seco, sem mofo, insetos ou cor estranha",
   "Chá medicinal e fitoterápico industrializado: registro ou aviso de notificado na Anvisa. Confira no site da Anvisa"
  ],
  "evite": [
   "Promessa de cura ou \"serve para tudo\"",
   "Produto sem nome científico ou sem fabricante",
   "Planta exposta a poeira e fumaça",
   "Planta seca com indicação de doença no pacote: isso só pode em medicamento regularizado"
  ],
  "fontes": [
   [
    "Anvisa: cartilha de fitoterápicos e plantas medicinais",
    "https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/medicamentos/publicacoes-sobre-medicamentos/orientacoes-sobre-o-uso-de-fitoterapicos-e-plantas-medicinais.pdf/@@display-file/file"
   ],
   [
    "Anvisa: respostas sobre fitoterápicos (venda em farmácias e ervanarias)",
    "https://www.gov.br/anvisa/pt-br/setorregulado/regularizacao/medicamentos/fitoterapicos-dinamizados-e-especificos/informes/fitoterapicos/consolidado-de-respostas-aos-questionamentos-recebidos-pela-cofid-em-2014.pdf/@@display-file/file"
   ],
   [
    "Embrapa: qualidade em plantas medicinais",
    "https://www.infoteca.cnptia.embrapa.br/bitstream/doc/884897/1/doc162.pdf"
   ]
  ]
 }
};
