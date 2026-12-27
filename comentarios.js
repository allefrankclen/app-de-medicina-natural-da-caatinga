// Comentários por planta. "estudos" = pesquisa ou serviço de saúde. "relatos" = experiência popular; nunca altera dose.
const COMENTARIOS={
'Aroeira-do-sertão':{
 estudos:[['Os taninos e as chalconas da planta são ligados à ação anti-inflamatória e contra bactérias. A dose segura ainda é pouco conhecida, e quase tudo foi testado só em laboratório ou em animais.','Revisão narrativa, 2025','https://www.researchgate.net/publication/394126268_Tradicional_uses_phytochemistry_and_biological_activities_of_Myracrodruon_urundeuva_aroeira-do-sertao_a_narrative_review'],
  ['Retirar a casca sem manejo ameaça a árvore. Prefira fornecedor que declare a origem.','Embrapa, plano de manejo','https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/160098/1/Plantas-da-Caatinga.-Plano-de-manejo..pdf']],
 relatos:[['Um diário de quintal conta o uso da parte interna da casca em gargarejo no inverno, para dor de garganta.','Instituto Tear','https://institutotear.org.br/diario-do-quintal-mel/']]},
'Alecrim-pimenta':{
 estudos:[['Cinco ensaios clínicos com produtos padronizados reduziram placa e sinais de gengivite, mas a maioria tem limitações de método. A tintura caseira não é igual a esses produtos.','Planta Medica, revisão de 2022','https://www.thieme-connect.de/products/ejournals/abstract/10.1055/a-1554-6947'],
  ['Em 55 pessoas, um enxaguante usado por 7 dias foi comparado à clorexidina e reduziu placa e inflamação.','Journal of Applied Oral Science, 2007','https://doaj.org/article/63cf008d1d8d4f2e91c4438735aa35f6']],
 relatos:[['Aparece em lambedores caseiros para o peito. O formulário oficial só traz uso externo, então este guia não ensina a beber.','Blog Vento Nordeste','https://papjerimum.blogspot.com/2012/09/do-lambedor-as-garrafadas-o-poder.html']]},
'Cumaru':{
 estudos:[['Ensaio da Universidade Federal do Ceará com 42 pessoas com asma leve: 62% melhoraram com o xarope e 10% com placebo, em 15 dias. Foi complemento ao tratamento, com xarope de laboratório. Não vale para receita caseira.','Brazilian Journal of Pharmaceutical Sciences, 2012','https://scielo.br/j/bjps/a/8YQ8qHqJZt9JvkcrYJxgSVy/?lang=en'],
  ['A cumarina elevou enzimas do fígado em uma pequena parte dos pacientes tratados com ela.','Revisão sobre cumarina e fígado','https://pmc.ncbi.nlm.nih.gov/articles/PMC9783661/'],
  ['A retirada da casca danifica muito a árvore, que está ameaçada. A Embrapa estuda usar plantas jovens cultivadas.','Embrapa','https://www.infoteca.cnptia.embrapa.br/handle/doc/159204']],
 relatos:[['No Cariri paraibano, a casca é usada em cozimento ou lambedor para gripe, tosse e bronquite.','Levantamento em Sumé, PB','https://anais.eneds.org.br/index.php/eneds/article/download/157/148/260']]},
'Babosa':{
 estudos:[['O gel na pele pode acelerar a cura de queimaduras e aliviar a dor. Às vezes causa ardor, coceira ou eczema.','NCCIH, governo dos EUA','https://www.nccih.nih.gov/health/aloe-vera'],
  ['Extratos da folha tomados pela boca foram ligados a casos de hepatite aguda.','NCCIH, governo dos EUA','https://www.nccih.nih.gov/health/aloe-vera']],
 relatos:[['Uma leitora ou leitor contou que gel de folha velha deixou a pele sensível da filha vermelha e coçando. O mesmo site sugere escorrer a seiva amarela da folha cortada antes do uso. Teste antes em uma área pequena.','Earth Clinic, comentários de leitores','https://www.earthclinic.com/remedies/aloe_vera.html?sortby=latest'],
  ['Muita gente mantém um vaso na janela da cozinha para queimaduras leves.','Earth Clinic, comentários de leitores','https://www.earthclinic.com/cures/burns.html?sort=rated']]},
'Gengibre':{
 estudos:[['Pode aumentar o efeito de anticoagulantes: há caso de sangramento no nariz com um anticoagulante parecido com a varfarina. Suplementos devem parar 2 semanas antes de cirurgia.','Memorial Sloan Kettering, hospital de câncer','https://www.mskcc.org/cancer-care/integrative-medicine/herbs/ginger'],
  ['As fontes divergem sobre gravidez: o NCCIH cita benefício contra enjoo, e o formulário brasileiro contraindica. Este guia segue a regra mais cautelosa. Converse no pré-natal.','NCCIH, governo dos EUA','https://www.nccih.nih.gov/health/ginger']],
 relatos:[['Funciona melhor para prevenir o enjoo do que depois que ele começa.','The People’s Pharmacy','https://www.peoplespharmacy.com/articles/ginger'],
  ['Uma pessoa contou alívio da azia com gengibre ao parar um remédio para o estômago. Outras fontes registram azia causada por ele. Pare se piorar.','The People’s Pharmacy, carta de leitor','https://www.peoplespharmacy.com/articles/ginger-capsules-help-for-getting-off-nexium']]},
'Camomila':{
 estudos:[['Já foram achados esporos de botulismo em camomila vendida a granel. Para criança pequena, prefira sachê de marca regularizada.','LactMed, biblioteca de medicina dos EUA','https://www.ncbi.nlm.nih.gov/books/NBK501808/'],
  ['Há relatos de interação com varfarina e de alergia em quem reage a margarida, crisântemo e calêndula.','NCCIH, governo dos EUA','https://www.nccih.nih.gov/health/chamomile']],
 relatos:[['Uma pessoa tinha cólicas que sumiram quando parou a xícara diária de camomila. Se o chá piorar a barriga, suspenda.','The People’s Pharmacy, carta de leitor','https://www.peoplespharmacy.com/articles/chamomile-tea-was-responsible-for-stomach-cramps']]}
};
const CENTROS=[
['Universidade Federal do Ceará, Farmácias Vivas','Criou em 1983 o modelo de horto com espécies certificadas. Lição: comece pela planta identificada por quem entende.','https://periodicos.ufc.br/eu/article/view/86279/232880'],
['University College London, Escola de Farmácia','Entre produtos de rodiola testados, 20% a 40% tinham rótulo errado ou adulteração. Lição: planta comprada também precisa de origem confiável.','https://pubmed.ncbi.nlm.nih.gov/26626192/'],
['Universidade do Mississippi, NCNPR','Mantém um jardim com mais de mil espécies medicinais e testa suplementos de plantas.','https://olemiss.edu/ncnpr/about/'],
['Universidade de Illinois em Chicago, Farmacognosia','Estudou a segurança de plantas usadas por mulheres, como lúpulo e alcaçuz, e seu efeito sobre o estrogênio. Lição: planta “hormonal” age como remédio e pede acompanhamento.','https://pharmacognosy.pharmacy.uic.edu/pharmacognosy/botanical-center/'],
['Western Sydney University, NICM','Pesquisa a qualidade das plantas e a interação delas com remédios. Lição: conte ao médico todo chá que você toma.','https://www.westernsydney.edu.au/nicmhri/research/pre-clinical-research/herbal-analysis-and-pharmacology'],
['Instituto de Botânica de Kunming, China','Ligado à Academia Chinesa de Ciências, estuda a química das plantas da medicina tradicional.','https://link.springer.com/article/10.1007/s13659-018-0183-9']
];
// Itens vistos só em resumo de busca (resumo:1): falta ler a página completa.
Object.assign(COMENTARIOS,{
"Chambá": {
"resumo": 1,
"estudos": [
[
"Ensaio com sorteio comparou um xarope padronizado de chambá com placebo em 114 crianças com tosse, em Sobral. Era xarope de composição controlada: não vale para receita caseira, e este guia não libera chambá para crianças.",
"Universidade Federal do Ceará, 2018",
"https://repositorio.ufc.br/handle/riufc/30676"
],
[
"Revisão cita estudos iniciais em gente com asma leve e moderada. Os autores dizem que ainda há poucos estudos em gente.",
"Revista Brasileira de Farmacognosia, 2017",
"https://scielo.br/j/rbfar/a/hxHjV7hr9xDtnvgtN84RCbc/?lang=en"
]
],
"relatos": [
[
"O povo usa as folhas para problemas do peito, como a tosse.",
"Universidade Federal do Ceará, 2018",
"https://repositorio.ufc.br/handle/riufc/30676"
]
]
},
"Cajueiro": {
"resumo": 1,
"estudos": [
[
"Não achamos teste da casca contra diarreia em gente. Uma revisão dos usos diz que falta pesquisa para entender como a planta age.",
"Revisão sobre usos do cajueiro, 2021",
"https://oasisbr.ibict.br/vufind/Record/UNIFEI_e0ff6389b36b42464906c99882e6dc8a"
]
],
"relatos": [
[
"No Nordeste, o povo usa o cajueiro para inflamação, ferimentos e diarreia.",
"Revisão sobre usos do cajueiro, 2021",
"https://oasisbr.ibict.br/vufind/Record/UNIFEI_e0ff6389b36b42464906c99882e6dc8a"
]
]
},
"Erva-cidreira de arbusto": {
"resumo": 1,
"estudos": [
[
"Ensaio com placebo testou o cheiro do óleo essencial em 62 pessoas com ansiedade. É pequeno e usou óleo, não chá.",
"Journal of Complementary Medicine Research, 2018",
"https://repositorio.ucv.edu.pe/handle/20.500.12692/36133"
],
[
"Um extrato foi testado em 60 pessoas com enxaqueca, sem grupo de comparação. Não dá para saber se a melhora veio da planta.",
"ClinicalTrials.gov, NCT01259947",
"https://clinicaltrials.gov/study/NCT01259947"
]
],
"relatos": [
[
"Em comunidades de Cruz das Almas, na Bahia, a planta é muito conhecida e usada como calmante.",
"Revista Magistra, UFRB",
"https://periodicos.ufrb.edu.br/index.php/magistra/article/download/5684/2998/23133"
]
]
},
"Jucá (pau-ferro)": {
"resumo": 1,
"estudos": [
[
"Uma pomada com pó da vagem foi testada em feridas de ratos. Não achamos teste em feridas de gente.",
"Estudo em ratos, Redalyc",
"https://www.redalyc.org/journal/3032/303245370002/html/"
],
[
"Uma revisão sobre segurança achou baixa toxicidade em geral. Os sinais de dano apareceram principalmente na gestação.",
"Revista REASE, revisão",
"https://periodicorease.pro.br/rease/en/article/view/27213"
]
],
"relatos": [
[
"O povo usa como ajuda em feridas. O mesmo material alerta para não tomar: pode irritar o estômago.",
"PET Farmácia, UFPB",
"https://www.ufpb.br/petfarmacia/contents/documentos/conversando-planta-em-evidencia-2023/CpiadeJucVERSOCOMPLETA.pdf"
]
]
},
"Barbatimão": {
"resumo": 1,
"estudos": [],
"relatos": [
[
"A casca é a parte mais usada pelo povo, quase sempre cozida, para feridas e infecções.",
"Molecules, revisão de 2018",
"https://pmc.ncbi.nlm.nih.gov/articles/PMC6017227/"
]
]
},
"Guaco": {
"resumo": 1,
"estudos": [
[
"Em 15 pessoas com asma, um xarope de guaco não abriu os brônquios nas 4 horas medidas. Era de outra espécie, a Mikania glomerata.",
"Universidade Federal do Paraná",
"https://acervodigital.ufpr.br/xmlui/handle/1884/53473"
]
],
"relatos": []
}
});
Object.assign(COMENTARIOS,{"Hortelã-pimenta": {"resumo": 1, "estudos": [["A diretriz americana de 2021 sugere hortelã-pimenta para aliviar os sintomas do intestino irritado, com evidência de baixa qualidade. Os dados são do óleo, não do chá.", "Colégio Americano de Gastroenterologia", "https://pubmed.ncbi.nlm.nih.gov/33315591/"], ["Em teste de laboratório, o chá de hortelã-pimenta teve pouco dos açúcares que fermentam e dão gases. O de camomila e o de erva-doce tiveram muito.", "Universidade Monash, Austrália", "https://www.monash.edu/medicine/ccs/gastroenterology/research/updates"]], "relatos": []}});
Object.assign(COMENTARIOS,{"Espinheira-santa": {"estudos": [["A Embrapa alerta que outras plantas com espinho na folha são vendidas como espinheira-santa. A troca é ilegal e pode fazer mal.", "Embrapa Florestas", "https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/574586/1/FL1853.pdf"]], "relatos": []}});
