# Progresso dos estudos

Teses, TCCs, artigos e relatórios abertos atrás de números de crime, estado por estado. Os números que serviram estão em `data/<UF>/estudos.csv`; as colunas estão explicadas em [data](data/README.md).

| Estado | Estudos com número | Linhas | Com bairro ou área | Anos |
|---|---|---|---|---|
| [AL](#al) | 9 | 2.344 | 2.325 | 2007 a 2020 |
| [AP](#ap) | 5 | 111 | 37 | 2007 a 2021 |
| [CE](#ce) | 20 | 3.287 e 32.959 crimes um a um | 3.261 | 2006 a 2021 |
| [DF](#df) | 9 | 669 e 613 crimes um a um | 633 | 2001 a 2019 |
| [GO](#go) | 41 | 1.476 e 48 crimes um a um | 1.027 | 1987 a 2025 |
| [MA](#ma) | 22 | 661 | 584 | 2005 a 2024 |
| [MS](#ms) | 9 | 392 | 186 | 2006 a 2022 |
| [PB](#pb) | 19 | 1.151 | 797 | 2000 a 2023 |
| [PE](#pe) | 18 | 16.866 | 1.288 | 2003 a 2025 |
| [PI](#pi) | 11 | 317 | 59 | 2013 a 2023 |
| [RN](#rn) | 10 | 2.270 | 1.435 | 2001 a 2021 |
| [RR](#rr) | 3 | 149 | 77 | 2008 a 2021 |
| [SC](#sc) | 10 | 871 | 677 | 2008 a 2023 |
| [TO](#to) | 8 | 186 | 94 | 2011 a 2021 |

## AL

Já havia no projeto morte violenta por bairro de 2012 a 2026; por isso só entraram outros crimes ou anos antes de 2012.

| estudo | link | crime, cidade, nível, anos | fonte do dado | extraído (n linhas) ou por que não |
|---|---|---|---|---|
| Silva, Dinâmicas intraurbanas e mobilidade criminal em Maceió (UFAL, 2020) | https://www.repositorio.ufal.br/handle/riufal/6808 (PDF aberto pelo Wayback) | roubo a transeunte, Maceió, cidade por ano e 15 bairros no triênio 2015 a 2017 | PC-AL, PM-AL e SERIS via LAI | 21 linhas. O autor tirou repetidos e registros sem local, então o total é menor que o real. Os mapas de todos os bairros por ano são só faixa de cor. Homicídio por bairro já existe em data/AL. Tabela 4 tem o total por mês da cidade (não extraída). Os apêndices são os pedidos de LAI, sem a base |
| Santos, As narrativas sobre as facções criminosas em Alagoas (UnB, 2019) | https://repositorio.unb.br/handle/10482/44588 | ocorrência com apreensão de drogas, Maceió, 19 bairros por ano, 2012 a 2017 | SSP-AL (NEAC) | 114 linhas; somas batem com 1.702, 1.350 e 249 do estudo |
| Oliveira, Sociedade do medo (UFAL Arapiraca, 2022) | https://ud10.arapiraca.ufal.br/repositorio/publicacoes/4199 | boletins da PM de todos os crimes juntos, Arapiraca, 10 bairros com mais casos por ano, 2016 a 2019 | 3º BPM | 42 linhas lidas do gráfico 10 (números impressos). O estudo não separa por crime, e 2019 pode não ser o ano inteiro |
| Alves et al., Homicídios em Maceió, 2007 a 2012 (RESS, 2014) | https://www.scielo.br/j/ress/a/bHhrBhGM3GJPtvf4BPmvtGj/?lang=pt | morte por agressão, Maceió, 9 bairros, soma de 6 anos | SIM | 9 linhas. É o bairro onde a pessoa morreu: Trapiche da Barra (1.712) aparece em primeiro porque 28% morreram em hospital |
| Santos, SIG para monitoramento da violência no 1º BPM (UFAL, 2020) | https://www.repositorio.ufal.br/handle/riufal/7355 (PDF pelo Wayback) | roubo em ônibus, área do 1º BPM em Maceió (14 bairros), 2018 e 2019 | SSP-AL (NEAC) | 2 linhas (soma da área). Os mapas têm pontos, sem tabela |
| Malaquias, Tráfico de drogas e homicídios em Maceió (UFAL, 2021) | https://www.repositorio.ufal.br/handle/123456789/9206 | homicídio julgado, Maceió | processos do júri | fora: são processos escolhidos, não contagem de crimes |
| Silva, B. L., políticas públicas e homicídios por bairro (UFAL/PROFIAP, 2026) | https://profiap.org.br/wp-content/uploads/2026/10/Bianca-Lima-Silva.pdf | homicídio, Maceió, bairro, 2020 a 2024 | SSP-AL | fora: já temos de fonte oficial |
| Configurações de homicídios em Maceió (Hygeia, 2024) | https://seer.ufu.br/index.php/hygeia/article/view/69021 | homicídio, Maceió, bairro, 2015 a 2017 | SSP-AL | fora: mapas por faixa e já temos |
| Território e violência (Caderno Pedagógico, 2024) | https://ojs.studiespublicacoes.com.br/ojs/index.php/cadped/article/download/6761/4260/18171 | morte violenta 2021, cidade e bairro | SSP-AL via LAI | fora: já temos |
| Policiamento integrado e CVLI (Rebena, 2026) | https://rebena.emnuvens.com.br/revista/index | morte violenta, bairros de Maceió, 2022 a 2025 | SSP-AL | fora: já temos |
| Roubos em Maceió (Diversitas Journal, 2021) | https://diversitasjournal.com.br/diversitas_journal/article/view/1845 | roubo a transeunte, Maceió, cidade, 2015 a 2017 | mesma base da tese 6808 | fora: repete a tese, sem bairro |
| Predição de crimes contra o patrimônio (IFAL) | https://repositorio.ifal.edu.br/handle/123456789/3107 | roubos em grade, Maceió e Arapiraca | SSP-AL | fora: só imagens e medidas do modelo |
| Painel de violência escolar ou social (IFAL Arapiraca) | https://repositorio.ifal.edu.br/handle/123456789/517 | casos por bairro | sistema próprio | fora: telas de demonstração |
| Nova gestão pública e índices de violência (IFAL) | https://repositorio.ifal.edu.br/handle/123456789/807 | morte violenta, estado | FBSP | fora: só estado |
| Desorganização social em Maceió (SciELO Preprints) | https://preprints.scielo.org/index.php/scielo/preprint/view/11661 | Benedito Bentes | entrevistas | fora: sem contagem |
| Nascimento e Gaudêncio, Crime e cidade em Alagoas (Latitude, 2013) | https://periodicos.ufal.br/latitude/article/view/1291 | homicídio, cidade | SIM | fora: só taxa; bairros citados sem número |
| Determinantes dos homicídios em Alagoas (REPD, 2016) | https://periodicos.ufal.br/repd/article/view/2594 | homicídio, municípios | SIM | fora: econometria, sem tabela (só o resumo foi lido) |
| Violência contra crianças no IML de Maceió (Cad. Saúde Pública, 2011) | https://cadernos.ensp.fiocruz.br/ojs/index.php/csp/article/view/4796 | 303 casos, 2008 e 2009 | IML | fora: amostra, sem bairro |
| Violência em São Sebastião (UFMG) | https://repositorio.ufmg.br/handle/1843/49807 | plano de ação | posto de saúde | fora: sem crime contado |
| Medeiros, Mercados de crédito (USP, 2026) | https://teses.usp.br/teses/disponiveis/8/8136/tde-26112026-172406/ | crédito e agiotagem | - | fora: não é sobre crime por local; o FONTES.md descreve errado |
| Delfino, Entre muros (UFAL, 2017) | https://www.repositorio.ufal.br/handle/riufal/2300 (PDF pelo Wayback) | roubo de rua, Maceió, os 50 bairros, por ano, 2012 a 2015; Tabuleiro do Martins, janeiro a julho de 2016 | SSP-AL (NEAC) | 2.119 linhas: 2.114 de bairro mês a mês, 4 do total anual da cidade e 1 do Tabuleiro em 2016. Somas 5.197, 6.364, 7.471 e 6.932 batem por mês e por bairro. Bairro sem linha num mês teve zero caso. "Roubo de rua" soma transeunte, celular, ônibus e outros; não inclui veículo nem banco. |
| Nascimento, Estupro em Maceió (RBSP, 2021) | https://www.redalyc.org/pdf/6888/688878287011.pdf | estupro, Maceió, cidade por ano e 10 bairros, 2015 a 2017 | SSP-AL | 13 linhas. O autor usou 1.827 de 3.311 registros (só os completos); 2015 é o ano mais incompleto, então a alta não é real. O texto cita 168 por ano no Jacintinho, a tabela dá 323 em três anos: valeu a tabela |
| Nascimento, Isolamento social e crime em Maceió (UFRPE, 2020) | https://www.journals.ufrpe.br/index.php/cadernosdecienciassociais/article/download/3393/482483594 | roubo, Maceió, por tipo e 10 bairros, janeiro a março de 2020 | PC-AL e PM-AL | 14 linhas; 756, 525 e 750 somam os 2.031 do estudo |
| Santos, Policiamento comunitário em Arapiraca (UFAL Arapiraca, 2018) | https://ud10.arapiraca.ufal.br/web/content?model=ud.biblioteca.anexo&field=arquivo&id=5088&download=true | boletins da PM de todos os crimes, Arapiraca, cidade e soma de 2 bairros, 2012 a 2016 | 3º BPM | 10 linhas, somas batem; falta dezembro de 2012 e de 2015 |
| O mapa da violência doméstica em Maceió em 2016 (UFAL, 2018) | https://www.seer.ufal.br/index.php/dphpi/article/view/5720 | violência doméstica, Maceió, bairro | registros da polícia | fora: só o resumo está publicado (2.143 casos na capital, sem a tabela de bairros) |
| Mortos ou presos (Diversitas, 2016) | https://diversitasjournal.com.br/diversitas_journal/article/view/686 | homicídio | SIM e presídio | fora: porcentagem por bairro tirada do artigo da RESS |
| Violações de direitos no SIPIA, Maceió (2025) | https://seer.unisc.br/index.php/psi/article/view/18518 | violência contra criança | conselho tutelar | fora: atendimento |
| Estupro na primeira macrorregião de Alagoas (Scientia Medica) | https://revistaseletronicas.pucrs.br/index.php/scientiamedica/article/view/44043 | estupro | IML | fora: sem bairro |
| Enfrentamento à violência contra a mulher em Maceió (UFES) | https://periodicos.ufes.br/einps/article/view/33383 | - | - | fora: resumo de 3 páginas, sem bairro |

### Bloqueados ou fora do ar

- Souza, Distribuição espacial da violência letal por homicídios em Maceió, 2010 a 2015 (UFF): https://app.uff.br/riuff/handle/1/6302 (o PDF dá erro 404, também no Wayback). Interessam 2010 e 2011.
- UFAL 10138, 2581 e 4348: repositório fora do ar e sem cópia no Wayback (testei 10138 e 4348; o 2581 só no site).

### Mapas de pontos que valeria georreferenciar

- UFAL 7355: assalto a ônibus, set/2018 (PDF 30, 7 pontos) e set/2019; roubo a transeunte, set/2019 (PDF 29, dezenas de pontos, base Google).
- UFAL 2300: roubo de rua no Tabuleiro do Martins, 2012 a 2016 (PDF 74 a 78, mapa de pontos e de calor).

### Autores ou órgãos cujo banco valeria pedir

- Autor da tese UFAL 6808: 9.973 roubos a transeunte com rua, dia e hora, 2015 a 2017.
- SSP-AL/NEAC: planilha com endereço, latitude e longitude de cada ocorrência (descrita na UFAL 7355; o NEAC só entrega até o bairro).
- Autora do artigo sobre violência doméstica em Maceió em 2016: 2.143 registros por bairro.
- NEAC: a tabela mensal de roubo de rua por bairro existe desde 2012; pedir 2016 em diante e roubo de veículo.
- 3º BPM de Arapiraca: boletins por bairro de 2016 a 2019.

### Buscas feitas

Oasis, Serper e Scholar com Maceió, Arapiraca e Rio Largo mais roubo, furto, veículo, ônibus, estupro, violência doméstica, bairro, geoprocessamento e mancha criminal (cerca de 35 consultas). Depois, parte das 40 consultas pagas divididas com a Paraíba, mais OpenAlex, OASIS e BDTD.

## AP

| estudo | link | crime, cidade, nível, anos | fonte do dado | extraído (n linhas) ou por que não |
|---|---|---|---|---|
| Almeida, Chagas e Ramos (Mercator, 2018) | https://www.scielo.br/j/mercator/a/dw53XdNyq4zSjYKbmKS3WVh/?lang=pt | mortes violentas, 6 bairros de Macapá, 2013 a 2015 | SEJUSP-AP | 18 linhas |
| Chagas, Almeida, Soares e Reis Netto (Caminhos de Geografia, 2019) | https://seer.ufu.br/index.php/caminhosdegeografia/article/view/41412 | mortes violentas, 3 bairros a mais, 2013 a 2015 | CIODES | 9 linhas; a soma da tabela do estudo não fecha |
| Gomes Junior e Ferreira (Ateliê Geográfico, 2026) | https://revistas.ufg.br/atelie/article/view/81832 | tráfico e uso de drogas, Macapá, 2020 e 2021 | SEJUSP-AP | 4 linhas |
| Rocha, Limitações da Lei Maria da Penha (UFPA, 2013) | https://repositorio.ufpa.br/handle/2011/4839 | 14 crimes contra a mulher, Macapá, 2007 a 2011 | Delegacia da Mulher | 70 linhas; soma das naturezas bate com o total de cada ano |
| Leal, Violência e suspeição na baixada do Ambrósio (Unifap, 2015) | https://repositorio.unifap.br/items/c44abcf5-5cb0-4977-b8d8-ee31644bf12f | ocorrências da PM, 5 bairros de Santana, 2013 | PM-AP, 4º BPM | 10 linhas |
| Artigo 4 do edital PPGSP (UFPA, 2020) | https://www.ppgsp.propesp.ufpa.br | mortes violentas, 8 bairros de Macapá, 2013 a 2015 | CIODES | não: mesma tabela de Caminhos de Geografia |
| Santos, crimes ambientais em Macapá (Unifap) | https://www2.unifap.br/ppgdas/files/2022/10/DISSERTACAO-SANCLER-EUGENIO-SOUZA-SANTOS.pdf | poluição sonora e crimes contra a fauna, 2011 a 2015 | Batalhão Ambiental | não: crime ambiental, fora do escopo do mapa |
| Miranda, violência de gênero em Oiapoque (Unifap) | https://repositorio.unifap.br | estupro de vulnerável (76), ameaça (111) e outros, 2015 a 2018 | delegacia | não: o texto diz até o 1º semestre de 2018 e o gráfico diz até janeiro; categorias se sobrepõem |
| Costa e outra, violência doméstica 2017 e 2018 (Unifap) | https://repositorio.unifap.br | registros da delegacia e do CIODES, Macapá | DCCM, CIODES | não: 3.530 é ora o ano de 2017, ora só janeiro a julho |
| Macedo, estupro de menores (Unifap) | https://repositorio.unifap.br | abuso sexual, 2009 e 2010 | DERCCA | não: o texto dá dois números diferentes de estupro para o mesmo ano |
| Unifap, outros 15 TCCs e dissertações (violência conjugal, polícia comunitária, feminicídio 2014 a 2018, trânsito, letalidade policial) | https://repositorio.unifap.br | vários | entrevistas, SIM, processos | não: entrevista, saúde ou só total do estado |
| Padrões estatísticos do feminicídio (Projeção 2936) | https://ojs.projecaoedocencia.com.br/index.php/Projecao3/article/view/2936 | feminicídio por município, 2015 a 2025 | Ministério da Justiça | não: já temos |
| Perfil da violência contra a mulher (Núcleo do Conhecimento, 2025) | https://www.nucleodoconhecimento.com.br | notificações por município | Sinan | não: notificação de saúde |
| Violência de gênero no campo (UERN 8403) | https://periodicos.apps.uern.br/index.php/RGI/article/view/8403 | violência contra a mulher, 2020 e 2021 | SEJUSP | não: só área rural e total do estado |
| Ipea 13597 e Dinâmicas da violência no Amapá | https://repositorio.ipea.gov.br/handle/11058/13597 | homicídio, letalidade policial | SIM, FBSP | não: taxa ou estado |
| UECE 4772, 4856, 10376; ARACÊ 8889; UnB 47298; ABEn; GeoAmazônia 15738 e 16758; Núcleo (políticas criminais) | https://revistas.uece.br/index.php/inovacaotecnologiasocial | vários | processos, entrevistas | não: processo, atendimento, sem contagem por lugar, ou outra cidade (Belém) |

### Bloqueados ou fora do ar
- http://www2.unifap.br/ppgeo/files/2025/12/Dissertacao_Jorge-Junior_PPGEO-UNIFAP.pdf: servidor não responde. O artigo do Ateliê Geográfico (Gomes Junior e Ferreira) sai dessa dissertação.
- bdigital.ufp.pt 10284/12283, 11843 e 11328: não entregaram o PDF.

### Mapas de pontos que valeria georreferenciar
- Mercator 2018, figuras 3 a 6: pontos das mortes violentas em 6 bairros de Macapá, 2013 a 2015.

### Autores ou órgãos cujo banco valeria pedir
- Clay Anderson Nunes Chagas (UFPA): CVLI por bairro de Macapá, 2013 a 2015, todos os bairros.

### Buscas feitas
Rodadas anteriores em Oasisbr, BDTD, Crossref, Google e Google Acadêmico; varredura do repositório da Unifap; mais 2 consultas novas ao Google, sem estudo novo.

## CE

Repositório da UFC: página do estudo em `https://repositorio.ufc.br/handle/riufc/<número>`.

| estudo | link | crime, cidade, nível, anos | fonte do dado | extraído ou por que não |
|---|---|---|---|---|
| SSPDS-CE, Relatório diário das principais ocorrências (08/07/2014 a 31/12/2017) e relatório da CIOPS (9 dias de 2006 e 2007) | PDFs arquivados no Wayback; o número de cada arquivo está no CSV | crime por crime, com data, hora, rua e bairro; Fortaleza, região metropolitana e interior | SSPDS-CE/CIOPS | 32.959 registros em estudos-registros.csv: 18.441 com rua, 2.747 só com bairro, 11.771 só com cidade. Ver nota 6 |
| LABVIDA/COVIO/LEV, Cartografia da criminalidade (UECE/UFC, 2010) e cadernos das Regionais I a VI | https://acervo.fortaleza.ce.gov.br/download-file/documentById?id=204810d7-65b2-453c-b335-a1e0361001b5 | homicídio, roubo, furto, lesão por bairro; ameaça, estupro e veículos na cidade; Fortaleza, 2007 a 2009 | SSPDS-CE | 535 linhas do texto e das tabelas. O `anexo_6.zip` nunca foi obtido (só há um erro 404 no Wayback), mas os anexos estão no acervo da Prefeitura: ver a linha seguinte |
| LABVIDA/COVIO/LEV, mapas e tabelas por Regional da mesma Cartografia (2010), 29 PDFs | https://acervo.fortaleza.ce.gov.br/pesquisa?categoria=CARTOGRAFIA&fonte=SIP+%2F+SSPDS | roubo, furto, lesão corporal, mortes violentas e relações conflituosas, **todos os bairros de Fortaleza**, 2007, 2008 e 2009 | SSPDS-CE | 1.280 linhas novas; 341 valores repetiam o texto e batem. Ver nota 1 |
| Vidas breves: assassinatos de adolescentes em Fortaleza (UECE, 2011) | https://acervo.fortaleza.ce.gov.br/download-file/documentById?id=c7e48507-7327-4525-9c5e-58202ebf0250 | homicídio geral e de adolescentes por bairro, 2007 a 2009 | SSPDS-CE | 33 linhas; só os dez bairros de cada ranking |
| Mendonça Neto, O cinturão de insegurança em Fortaleza (UFC, 2024) | riufc/76096 | roubo, furto, homicídio, armas por bairro, 2021 | SSPDS-CE | 123 linhas |
| Santos, Ensaios sobre violência e criminalidade (UFC, 2020) | riufc/56800 | furto e roubo juntos por bairro, 2010 a 2014 e 2015 a 2019 | SSPDS-CE | 56 linhas |
| Freitas, Jardim das Oliveiras (UFC, 2010) | riufc/7828 | mortes por agressão, todos os bairros de Fortaleza, 2006 | SIM | 86 linhas, completo |
| Costa e Pequeno (org.), Fortaleza: transformações na ordem urbana (2015) | https://www.observatoriodasmetropoles.net.br/wp-content/uploads/biblioteca/serie_ordemurbana_fortaleza.pdf | mortes por agressão por área de ponderação, 2010 | SIM | 16 linhas |
| Ferreira Filho, Pacto por um Ceará Pacífico (UFC, 2019) | riufc/40955 | CVLI em seis bairros, 2014 a 2017 | SSPDS-CE | 24 linhas |
| Oliveira Júnior, Perfil vitimológico nos CVLI (UFC, 2020) | riufc/55210 | CVLI por AIS, Fortaleza, 2014 a 2019 | SSPDS-CE | 60 linhas |
| Oliveira, Mapeamento da criminalidade em Fortaleza (UFC, 2019) | riufc/48972 | sete crimes por AIS, 2018 | SSPDS-CE | 70 linhas |
| Dias, Violência e comércio no Quintino Cunha (UFC, 2023) | riufc/76027 | CVLI e furto por AIS, 2021 | SSPDS-CE | 17 linhas |
| Cada Vida Importa, relatório 2017.2 (Assembleia, 2018) | https://cadavidaimporta.com.br/wp-content/uploads/2018/05/Relato%CC%81rio-2017.2-CORRIGIDO.pdf | mortes por agressão, 20 bairros, 2017 | SIM | 20 linhas |
| Pesquisa SENASP sobre violência sexual contra criança, RMF (2006) | https://bibliotecadigital.mj.gov.br/bitstream/1/3718/1/40est_anali_comp_dina_esta_espci.pdf | notificações de conselho tutelar, delegacia especializada, 2003 a 2005 | conselhos, DCECA | não: atendimento, sem bairro; a tabela da DCECA soma o total geral com as partes |
| Bezerra, Cruz e Aguiar, CVLI na região metropolitana (UECE, 2019) | https://revistas.uece.br/index.php/CECiT/article/download/783/8596/39485 | CVLI por mês e AIS, Fortaleza, 2016 (6 AIS antigas) e 2017 (10 AIS) | SSPDS-CE | 192 linhas; somam 1.007 e 1.978, iguais ao impresso |
| Mota, determinantes dos homicídios (UFC, 2023) e artigo de 2025 | riufc/75960 | média anual de homicídios por bairro, 2010 a 2021 | SIM | não: média arredondada não é contagem |
| Análise espacial da violência em Caucaia (UFU, 2025) | https://seer.ufu.br/index.php/braziliangeojournal/article/view/75960/41671 | CVLI por setor censitário, Caucaia | SSPDS-CE | não: só mapa por faixa |
| Entre a insegurança e a moradia, Caucaia (2025) | https://dialnet.unirioja.es/descarga/articulo/10458105.pdf | CVLI, Caucaia, 2015 a 2018 | SSPDS-CE | não: só mapa Kernel e taxa |
| Facções em Juazeiro do Norte (USP, 2023) | https://revistas.usp.br/plural/article/download/213892/201505/669861 | pichações por bairro | autores | não: não conta crime |
| Municipalização da segurança, Maracanaú (Unipace) | https://unipacealece.al.ce.gov.br/repositorio/downloads/pelo-id/48 | CVLI do estado | SSPDS-CE | não: só estado |
| Farias, bairros periféricos de Sobral (UFC, 2020) e dissertação do mesmo tema | riufc/63665, riufc/46746 | homicídios, Sobral, 2007 a 2018 | SIM | não: total da cidade, que já temos |
| O Raio da Criminalidade (IPECE, 2019) e tese de Oliveira (UFC, 2019) | riufc/41912 | taxa de homicídio por bairro, 2018 | SSPDS-CE | não: só mapa por faixa e taxa |
| Sousa, homicídios em Fortaleza 2004 a 2006 (UFC, 2010) | riufc/6964 | coeficiente por bairro | SIM | não: só taxa em mapa |
| Araujo (2023), Freitas (2022), Arruda (2025), Holanda, Silva: modelos econométricos (UFC) | riufc/71068, 72647, 82918, 88191, 69851 | taxas de furto, roubo e homicídio por bairro, 2009 a 2020 | SSPDS-CE | não: só mapas e gráficos de taxa. **Têm o banco completo por bairro** |
| Deolino Neto, mineração de ocorrências (UFC, 2017) | riufc/29565 | relatórios diários de jan a mai/2017, Fortaleza e RMF | SSPDS-CE | não: a fonte original (relatório diário) está em estudos-registros.csv |
| Benício, homicídio de jovens em Fortaleza (UFC, 2018) | riufc/31395 | mortes por agressão, 18 bairros, 2015 | SIM | 18 linhas; a lista de 2017 ficou de fora porque o Cada Vida Importa traz número mais novo |
| Loureiro (2021), Vale (2018), Oliveira (2020), Silva (2024), Batista (2022), Labor 72038 | riufc/67145, 33659, 50657, 83223, 64457 | homicídio de jovens, feminicídio, macrorregião | SIM, processos | não: amostra judicial, macrorregião ou total já publicado |
| Queiroz Neto (2020), Nunes Junior (2020), Oliveira (Quixadá, 2020) | riufc/53759, 51515, 55717 | ferramentas de mapa e previsão de crimes | SSPDS-CE | não: sem tabela por bairro |
| Prefeitura (SEUMA), Plano de Caminhabilidade, caderno de diagnóstico (2020) | https://urbanismoemeioambiente.fortaleza.ce.gov.br/images/urbanismo-e-meio-ambiente/infocidade/caderno_de_diagnostico.pdf | furto, roubo (CVP 1 e CVP 2), CVLI e crimes sexuais por mês e AIS, 2019 | SSPDS-CE | 600 linhas; todas as somas batem |
| SSPDS-CE, listas mensais de vítimas de CVLI (jan/2014 a dez/2015, e jan/2018) | Wayback, número do arquivo no CSV | CVLI por mês e AIS, Fortaleza | SSPDS-CE | 152 linhas, contagem por AIS; os nomes das listas não foram gravados. As listas de 2016 e 2017 não entraram porque Bezerra e outros já trazem esses anos |
| Barreira, Paiva e Moraes, Fortaleza 2040, anexo XI, vol. II (IPLANFOR, 2015) | https://acervo.fortaleza.ce.gov.br/download-file/documentById?id=ec71c362-514d-421f-9e91-b46d496aa034 | CVLI por AIS, Fortaleza, janeiro a maio de 2013 a 2015 | SSPDS-CE | 6 linhas (2013); 2014 e 2015 saíram porque as listas mensais da SSPDS dão o mesmo número por mês (713 em 2015) |
| Livro SUPESP 2025; boletim do SIM 2024; boletim de adolescentes | ce.gov.br | cidade e estado | SSPDS-CE, SIM | não: já em W/data |
| Paiva, Contingências da violência; Freitas, Espaços do medo; Barbosa | acervo.fortaleza.ce.gov.br; riufc/52894, 88446 | texto qualitativo | - | não: sem contagem |
| Oliveira, Boa Vista (UFC, 2018) | riufc/40235 | Boa Vista, RR | - | não: é de Roraima |

### Bloqueados ou fora do ar
- `http://www.uece.br/labvida/dmdocuments/anexo_6.zip`: anexos com todos os bairros da Cartografia; 404 no Wayback.
- UECE (siduece.uece.br), dissertação 85594 sobre o Benfica: pede navegador.
- https://dialnet.unirioja.es/descarga/articulo/8723680.pdf (Juazeiro do Norte): sem resposta.
- UFBA ri/39526: bloqueio 468. UFC riufc/53296, 56162, 6793, 77010, 82638, 78415, 6330: o arquivo não baixou.

### Mapas de pontos que valeria georreferenciar
- Caucaia: mapa de CVLI por setor (Figura 3, UFU 2025). Fortaleza: hotspots de Queiroz Neto (riufc/53759).

### Autores ou órgãos cujo banco valeria pedir
- LABVIDA/UECE: anexos da Cartografia (todos os bairros, 2007 a 2009).
- CAEN/UFC (Araujo, Freitas, Arruda): furto, roubo e CVLI por bairro e mês, 2009 a 2020.

### Notas
1. Cartografia, mapas por Regional: 24 das 29 tabelas fecham com o total impresso. Nas quatro da Regional IV que não fecham, a diferença vem de Parangaba ou Couto Fernandes (o total usa número antigo), menos 30 registros de relações conflituosas em 2007, sem explicação. A quinta está na nota 2. Traço na tabela ficou de fora. **Falta o furto da Regional I**: o acervo tem no lugar uma segunda cópia do mapa de mortes violentas.
2. Lesão corporal de 2009 na Regional II: a coluna impressa pulou Meireles (143) e desceu uma linha. Mucuripe, Praia de Iracema, Praia do Futuro I e II ficaram de fora.
3. Lesão corporal de Jangurussu e Conjunto Palmeiras: as 6 linhas que vinham da Tabela 28 foram trocadas pelas do mapa da Regional VI, que fecham com o total (a Tabela 28 somava os dois bairros em um e repetia o Jangurussu no outro).
4. "Mortes violentas" da Cartografia junta homicídio com suicídio, trânsito e outras mortes acidentais. Não serve como CVLI.
5. As AIS mudaram em 2016/2017: as linhas com "(divisão de 2014)" usam as seis áreas antigas.
6. Relatório diário: é um resumo, não o total. Em homicídio, traz perto de 75% das mortes violentas do Ceará e 80% das de Fortaleza (2015 a 2017). Nos outros crimes é seleção da polícia, quase sempre com prisão: serve para o mapa de pontos, não para taxa. Um registro é uma ocorrência, não uma vítima.
7. Ficaram de fora do relatório diário: veículo localizado, mandado, captura, acidente e apreensão sem crime; e cerca de 1.600 crimes sem cidade legível. Faltam 14 dias: 21/08/2014, 15/01, 26/02 e 18/07/2015, 30/03/2016, 19/02, 12 e 13/04, 05/05, 02, 03 e 17/06, 08/07 e 24/10/2017. Alguns existem só como imagem (PDF 5800, de 12/04/2017).
8. Privacidade: nome, idade, placa e número de casa não foram gravados. Crime sexual e violência doméstica vão no máximo até o bairro, sem hora. Os PDFs de origem trazem nome de suspeito, por isso o CSV dá o número do arquivo, sem link direto.

### Buscas feitas
Oasisbr, BDTD, OpenAlex e Crossref; Google e Google Scholar com Fortaleza, Caucaia, Maracanaú, Juazeiro do Norte, Crato e Sobral; acervo digital da Prefeitura de Fortaleza (tema Violência, 61 itens); CDX do Wayback para o domínio da SSPDS-CE.

## DF

| Estudo | Link | Crime, cidade, nível, anos | Fonte do dado | Resultado |
|---|---|---|---|---|
| Fernandes, O Programa Ação pela Vida e seus impactos nos índices de criminalidade do DF (PM-GO, 2013) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/5502) | homicídio doloso, tentativa de homicídio, roubo seguido de morte (latrocínio), roubo com restrição de liberdade, roubo em transporte coletivo e mais 12; Brasília; cidade; 2012 a 2013 | SSP-DF | extraído (34 linhas) |
| Santos, Análise da distribuição da criminalidade no Distrito Federal utilizando estatística espacial (UnB, 2013) | [abrir](https://bdm.unb.br/handle/10483/6561) | furto, lesão corporal; Brasília; bairro; 2010 a 2011 | SSP-DF | extraído (120 linhas) |
| Santos, Geografia e a distribuição espacial dos homicídios: um estudo sobre a violência em Ceilândia (UnB, 2021) | [abrir](https://bdm.unb.br/handle/10483/28741) | homicídio doloso; Brasília; bairro; 2010 a 2013 | PCDF | extraído (110 linhas) |
| Salles, Diretrizes para o espaço urbano público inibidor de delitos (UnB, 2007) | [abrir](http://repositorio.unb.br/handle/10482/1126) | roubo de veículo, roubo a transeunte, furto de veículo, furto em veículo, furto a transeunte; Brasília; bairro; 2004 a 2006 | PCDF | extraído (10 linhas) |
| Costa, Crime e medo: modelo multi-método de prevenção criminal pelo design ambiental (UnB, 2022) | [abrir](http://repositorio.unb.br/handle/10482/46507) | lesão corporal, vias de fato, roubo de veículo, roubo a transeunte, roubo em parada de ônibus e mais 2; Brasília; bairro; 2018 a 2019 | PCDF | extraído (14 linhas) |
| Ferraz, Relações entre desenho urbano e ocorrências criminais: o caso do Distrito Federal (UnB, 2017) | [abrir](http://repositorio.unb.br/handle/10482/31352) | roubo a comércio, furto de veículo e em veículo, roubo a transeunte, sequestro relâmpago, roubo de veículo e carga e mais 1; Brasília; bairro; 2009 a 2014 | SSP-DF | extraído (360 linhas) |
| Nunes e Costa, Distrito Federal e Brasília: dinâmica urbana, violência e heterogeneidade social (Cadernos Metrópole 17, 2007) | [abrir](https://www.redalyc.org/pdf/4028/402837795002.pdf) | mortes por agressão (saúde); Brasília; bairro; 2001 | DATASUS/SIM | extraído (19 linhas) |
| Santos Filho, Inteligência policial: um estudo sobre os benefícios de informações georreferenciadas (UCB, 2012) | [abrir](https://bdtd.ucb.br:8443/jspui/handle/123456789/1375) | tráfico de drogas; Brasília; cidade; 2010 a 2011 | PCDF (sistema Millenium) | extraído (2 linhas) |
| Riebold, Dinâmica da violência na Universidade de Brasília (UnB, 2015) | [abrir](https://bdm.unb.br/handle/10483/19242) | 11 crimes, um por um; campus Darcy Ribeiro e entorno; lugar do campus; 2009 a 2014 | SSP-DF | extraído (613 linhas em estudos-registros.csv) |
| Souza, A relação entre a taxa de homicídios e a renda per capita das regiões administrativas do DF (UCB) | [abrir](https://bdtd.ucb.br:8443/jspui/handle/tede/3605) | homicídio; região administrativa | PCDF | não: só taxa e gráfico de dispersão |
| Santos, Evolução dos gastos em segurança pública e dos índices de criminalidade no DF, 2000 a 2019 (UnB, 2020) | [abrir](https://bdm.unb.br/handle/10483/28909) | mortes violentas e crimes contra o patrimônio; DF; 2000 a 2019 | SSP-DF | não: gráficos só com taxa por 100 mil |
| Santos, Territórios intencionalmente de risco: a violência no Rio de Janeiro e no DF (UnB, 2015) | [abrir](http://repositorio.unb.br/handle/10482/18895) | homicídio; região administrativa | PCDF | não: médias e taxas por 100 mil |
| Calixter e outros, Morfologia urbana, segurança pública e a sensação de medo em Brasília (capítulo, UnB) | [abrir](http://repositorio.unb.br/handle/10482/44637) | crimes; região administrativa | SSP-DF | não: mapa por cor e taxa |
| Lopes, Dinâmica da criminalidade no Distrito Federal: uma análise à luz de indicadores socioeconômicos (UnB, 2025) | [abrir](http://repositorio.unb.br/handle/10482/52635) | estelionato; DF | PCDF | não: modelo estatístico sem tabela de contagem |
| Humanes, Crimes de estupro no Distrito Federal, 2018 a 2021 (UnB, 2026) | [abrir](http://repositorio.unb.br/handle/10482/55802) | estupro; região administrativa; 2018 a 2021 | SSP-DF | não: já temos em data/DF; os pontos ficam fora por ser crime sexual |
| Rocha, Impacto da criminalidade sobre o valor de imóveis no DF (UnB) | [abrir](https://bdm.unb.br/handle/10483/19432) | crimes; região administrativa | SSP-DF | não: regressão sem contagem |
| Siqueira, O espaço urbano e o crime (CEUB) | [abrir](https://repositorio.uniceub.br/handle/prefix/14394) | crimes; DF |  | não: quadros de texto e mapa |
| Siqueira e outros, Um estudo de caso da relação de crimes contra transeuntes em regiões administrativas do DF (CEUB, 2020) | [abrir](https://repositorio.uniceub.br/handle/prefix/14533) | crimes; DF |  | não: quadros de texto e mapa |
| Dinâmicas da violência no território brasileiro: Distrito Federal (Ipea, 2026) | [abrir](https://repositorio.ipea.gov.br/bitstreams/563a1676-d393-4b9e-87ea-1b27c56a234e/download) | homicídio; DF | SSP-DF e SIM | não: nada além do que data/DF tem |
| Costa e outros, Investigação e processamento dos homicídios na Área Metropolitana de Brasília (RBSP, 2016) | [abrir](https://www.redalyc.org/pdf/6888/688876724002.pdf) | homicídio; Entorno; 2010 | UnB/Nevis | não: cidades de Goiás, ver GO.md |

### Conferência de estudos-registros.csv

- São 613 ocorrências do anexo B do Riebold. O anexo tem 673 linhas; 60 são de trânsito e ficaram fora.
- Não há coordenada em nenhuma linha. O estudo dá só o nome do lugar, e nada foi tirado de mapa. Por isso não existe erro de posição a estimar.
- A precisão foi refeita: 445 com nome de prédio, estacionamento ou lugar (`local`), 17 só com a via (`rua`) e 151 genéricas, como "UNB" ou "Estacionamento da UNB" (`bairro`).
- 192 linhas que diziam "Plano Piloto", mas são do campus, passaram para "Campus Universitário Darcy Ribeiro".
- Nas moradias (Colina e Casa do Estudante) saiu o bloco. Saíram também um número de sala e o nome de um artista. Os 3 estupros têm só o bairro.
- Todas as datas são válidas, de 2009 a 2014. O anexo não traz hora.

### Qualidade

- Ferraz: são só os locais com mais casos de cada região, somando 62 meses (janeiro de 2009 a fevereiro de 2014). A soma não é o total da região. Em roubo a residência e sequestro relâmpago, quadras com conjunto foram juntadas na quadra. Ficaram fora as chácaras de Águas Claras (endereço de casa), 3 linhas do Gama só com CEP e uma tabela sem número.
- Santos (UnB, 2021): 2010 soma 638 e o estudo imprime 639. Os anos 2016 e 2019 não fecham (593 e 539; 393 e 409) e não entraram.
- Nunes e Costa: a tabela diz 2001 no título e 2000 na fonte. Soma 635, e o SIM tem 774 no DF em 2001.
- Santos (UnB, 2013): o estudo não traz total para comparar.
- Conferidos por imagem contra o PDF: Fernandes (2013), Salles (gráfico 7), Ferraz (p. 213, 218 e 220) e Santos Filho (figura 14).

### Bloqueados ou fora do ar

- [Características epidemiológicas da violência contra a mulher no DF, 2009 a 2012 (RESS, 2016)](https://www.scielosp.org/pdf/ress/2016.v25n2/331-342/pt): o site pede verificação do navegador.
- [Avaliação dos homicídios na Área Metropolitana de Brasília (2014)](https://www.academia.edu/55500077): só com conta no Academia.
- [Segurança pública e participação social no DF (Ipea, 2016)](https://repositorio.ipea.gov.br/bitstreams/c682c9e0-7ab0-4381-9078-e3c0b169550a/download): não aberto, trata dos conselhos.

### Mapas de pontos que valeria georreferenciar

- [Santos, homicídios em Ceilândia (UnB, 2021)](https://bdm.unb.br/handle/10483/28741): mapas 3 a 12, por quadra, em faixa de cor. Dá a quadra, mas não o número.
- Lugares do campus em estudos-registros.csv: dá para achar o prédio pelo nome no OpenStreetMap.

### Autores ou órgãos cujo banco valeria pedir

- Ferraz (UnB, 2017): ocorrências da SSP-DF por endereço, 2009 a 2014, em todo o DF.
- PCDF (DGI) ou Santos (UnB, 2021): homicídios de Ceilândia por quadra.

### Buscas feitas

- OasisBR: Ceilândia, Samambaia, Plano Piloto, regiões administrativas, manchas criminais, roubo a transeunte, furto de veículo.
- Google Acadêmico: crime por quadra, superquadras, Setor Comercial Sul, Rodoviária, Guará, Taguatinga, Águas Claras, homicídio nos anos 1990, estupro e violência doméstica por região. As últimas não trouxeram estudo novo com número.

## GO

| Estudo | Link | Crime, cidade, nível, anos | Fonte do dado | Resultado |
|---|---|---|---|---|
| Nascimento, Análise multitemporal dos registros de crimes das AISPs 14 e 15 em Anápolis (PM-GO, 2018) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/2344) | crimes contra a pessoa (exceto homicídio), furto de documentos, furto de veículo, furto em comércio, furto em residência e mais 7; Anápolis; bairro e cidade; 2017 a 2018 | SSP-GO | extraído (44 linhas) |
| Fróes, Violência urbana em Aparecida de Goiânia (PUC-GO, 2017) | [abrir](https://tede2.pucgoias.edu.br/handle/tede/3654) | estupro, furto de veículo, furto em comércio, furto em residência, homicídio culposo no trânsito e mais 9; Aparecida de Goiânia; cidade; 2011 a 2015 | SSP-GO | extraído (25 linhas) |
| Amorim, A prostituição na Vila Nossa Senhora de Lourdes como motivador criminal (PM-GO, 2015) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/5268) | homicídio doloso, lesão corporal, roubo a transeunte, roubo em residência, furto em residência e mais 5; Aparecida de Goiânia; bairro; 2014 a 2015 | PM-GO | extraído (87 linhas) |
| Moraes, Panorama estatístico de homicídios na comarca de Aparecida de Goiânia em 2005 (PM-GO, 2008) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/5419) | homicídio doloso; Aparecida de Goiânia; bairro; 2005 | PC-GO | extraído (27 linhas) |
| Louza, Os crimes de roubo no Cruzeiro do Sul e bairros do 41º BPM (PM-GO, 2023) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/2665) | roubo; Aparecida de Goiânia; bairro; 2016 a 2023 | SSP-GO | extraído (24 linhas) |
| Alcântara, Atuação da Polícia Militar na execução penal em Carmo do Rio Verde (PM-GO, 2018) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/1917) | furto, roubo, tráfico de drogas; Carmo do Rio Verde, Ceres, Mozarlândia, Rialma, Uruana; cidade; 2016 a 2018 | SSP-GO | extraído (16 linhas) |
| Rosa, A geografia do crime em Catalão (UFU, 2015) | [abrir](https://repositorio.ufu.br/handle/123456789/16234) | roubo, furto, ameaça, furto a transeunte, furto de bicicleta e mais 10; Catalão; bairro e cidade; 2006 a 2013 | PC-GO | extraído (114 linhas) |
| Núcleo de Estatística e Análise Criminal, relatório de bairros (Prefeitura de Cidade Ocidental, 2019) | [abrir](https://cidadeocidental.go.gov.br/wp-content/uploads/2025/12/beefd7a089b3cd479d71da81c3d39e36.pdf) | roubo a transeunte, furto em residência, roubo de veículo, roubo em residência, roubo a comércio e mais 2; Cidade Ocidental; bairro; 2017 a 2019 | SSP-GO (NEAC) | extraído (243 linhas) |
| De Oliveira, A importância da análise criminal para o serviço operacional (PM-GO, 2018) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/4193) | furto, roubo; Formosa; bairro; 2017 a 2018 | SSP-GO | extraído (8 linhas) |
| Martins, Reflexo da audiência de custódia na atividade policial em Formosa (PM-GO, 2018) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/1621) | furto a transeunte, furto de veículo, furto em comércio, furto em residência; Formosa; cidade; 2016 a 2017 | SSP-GO | extraído (8 linhas) |
| Silva, Policiamento comunitário na prevenção da criminalidade em Formosa (PM-GO, 2018) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/4154) | roubo a comércio, roubo a transeunte, roubo de veículo, roubo em residência, furto em residência; Formosa; cidade; 2016 a 2018 | SSP-GO | extraído (33 linhas) |
| Costa, Análise dos homicídios consumados e tentados em Formosa no primeiro semestre de 2019 (PM-GO, 2020) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/2410) | tentativa de homicídio, homicídio doloso; Formosa; bairro; 2019 | SSP-GO | extraído (21 linhas) |
| Santos, Criminalidade em Goiânia: mapeamento dos crimes contra a pessoa de 2010 a 2014 (UFG, 2016) | [abrir](http://repositorio.bc.ufg.br/tede/handle/tede/6604) | associação para o tráfico, lesão corporal seguida de morte, roubo seguido de morte (latrocínio), tráfico de drogas; Goiânia; cidade; 2010 a 2014 | PC-GO | extraído (16 linhas) |
| Souza, O impacto dos principais crimes contra o patrimônio em Goiânia em 2016 (PM-GO, 2017) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/5439) | crimes contra a pessoa, crimes contra o patrimônio, crimes sexuais, furto, furto a transeunte e mais 21; Goiânia; cidade; 2016 | SSP-GO | extraído (26 linhas) |
| Florindo, Efetividade do policiamento comunitário no estado de Goiás (PM-GO, 2018) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/4449) | estupro, furto de veículo, furto em comércio, furto em residência, homicídio culposo no trânsito e mais 9; Goiânia; cidade; 2011 a 2015 | SSP-GO | extraído (38 linhas) |
| Neto, Os impactos da reincidência penal no policiamento ostensivo na capital (PM-GO, 2018) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/4828) | estupro, furto a transeunte, furto em comércio, roubo a comércio, roubo em residência e mais 4; Goiânia; cidade; 2017 a 2018 | SSP-GO | extraído (14 linhas) |
| Rodrigues, Estudo da queda na taxa de criminalidade no estado de Goiás 2018-2022 (PM-GO, 2023) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/2703) | furto, roubo; Goiânia; cidade; 2018 a 2022 | SSP-GO | extraído (10 linhas) |
| Oliveira Junior, Análise multitemporal de roubos, furtos e recuperação de veículos em Goiânia (PM-GO, 2018) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/1519) | furto de celular, furto de documentos, furto de veículo, furto em residência, furto em transporte coletivo e mais 4; Goiânia; cidade; 2017 | SSP-GO | extraído (9 linhas) |
| Limeira e Sousa, Proposta de criação de grupo especializado em roubos e furtos de veículos em Goiânia (PM-GO, 2008) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/5221) | furto de veículo, roubo de veículo; Goiânia; cidade; 2008 | PC-GO (DFRVA) | extraído (2 linhas) |
| Batista, Atuação da segurança pública frente aos crimes de furto e roubo de veículos em Goiânia (PM-GO, 2015) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/4914) | furto de veículo, roubo de veículo; Goiânia; cidade; 2013 a 2014 | SSP-GO | extraído (4 linhas) |
| Almeida, Análise do policiamento comunitário na área do 38º BPM (PM-GO, 2023) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/2817) | furto e roubo; Goiânia; bairro; 2022 a 2023 | SSP-GO | extraído (46 linhas) |
| Ferro, Furtos à residência na região noroeste de Goiânia (PM-GO, 2015) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/4919) | furto em residência; Goiânia; bairro; 2013 a 2014 | SSP-GO | extraído (191 linhas) |
| Araújo, Homicídios contra a juventude negra na Região Metropolitana de Goiânia (UFG, 2019) | [abrir](http://repositorio.bc.ufg.br/tede/handle/tede/10681) | homicídio doloso; Goiânia; bairro; 2008 a 2017 | SSP-GO | extraído (81 linhas) |
| Oliveira, Aplicação do georreferenciamento como ferramenta para gestão tático-operacional (PM-GO, 2019) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/2147) | homicídio doloso; Goiânia; bairro; 2017 | SSP-GO | extraído (21 linhas) |
| Cintra, O estudo da criminologia voltado para a infraestrutura em uma visão ecológica (PM-GO, 2018) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/1446) | homicídio doloso, tentativa de homicídio; Goiânia; bairro; 2017 | SSP-GO | extraído (6 linhas) |
| Silva, Indicadores científicos para a Polícia Militar: homicídios em Goiânia (PM-GO, 2008) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/5361) | homicídio e tentativa de homicídio; Goiânia; bairro; 2006 | PM-GO (CIOE) | extraído (7 linhas) |
| Caixeta, Métodos de análise criminal no policiamento do 1º CRPM (PM-GO, 2018) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/4881) | roubo de veículo, roubo; Goiânia; bairro; 2018 | SSP-GO | extraído (24 linhas) |
| Limeira e Sousa, Proposta de criação de grupo especializado em roubos e furtos de veículos em Goiânia (PM-GO, 2008) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/5221) | roubo de veículo; Goiânia; bairro; 2008 | PM-GO (CIOE) | extraído (12 linhas) |
| Costa, Efeitos do patrulhamento escolar nos bairros de Goiânia (PM-GO, 2026) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/6606) | tráfico de drogas; Goiânia; bairro; 2022 a 2025 | SSP-GO | extraído (7 linhas) |
| Rodrigues, Os homicídios registrados no ano de 2018 na cidade de Itaberaí (UFG, 2021) | [abrir](https://repositorio.bc.ufg.br/riserver/api/core/bitstreams/eaaf6864-4d8d-4968-aff1-3a65daa1783a/content) | homicídio doloso; Itaberaí; bairro; 2018 | PC-GO | extraído (17 linhas) |
| Ferreira, Panorama dos índices de homicídio, tráfico e roubo de cargas em Itumbiara (PM-GO, 2018) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/1768) | tráfico de drogas; Itumbiara; cidade; 2016 | SSP-GO | extraído (1 linhas) |
| Carvalho, Estratégias de redução de roubos e furtos em Jataí (PM-GO, 2023) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/3104) | furto, roubo; Jataí; bairro; 2023 | SSP-GO | extraído (119 linhas) |
| Cedro, A violência letal intencional no município de Luziânia (UFSCar, 2018) | [abrir](https://repositorio.ufscar.br/handle/20.500.14289/10267) | homicídio doloso; Luziânia; bairro; 2016 | PM-GO (10º BPM) | extraído (12 linhas) |
| Alarcão, A incidência dos crimes de homicídio em Quirinópolis de 2013 a 2017 (PM-GO, 2018) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/4020) | homicídio doloso; Quirinópolis; bairro; 2013 a 2017 | SSP-GO | extraído (21 linhas) |
| Gonçalves, Abordagem policial e registro integrado na verificação de furto e roubo de celular (PM-GO, 2018) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/4261) | furto de celular, roubo de celular; Rio Verde; bairro; 2017 | SSP-GO | extraído (20 linhas) |
| Silva, Violência e criminalidade em Águas Lindas de Goiás (PM-GO, 2018) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/460) | estupro, furto a transeunte, furto de veículo, furto em comércio, furto em residência e mais 4; Águas Lindas de Goiás; cidade; 2017 | SSP-GO | extraído (9 linhas) |
| Sousa, Envolvimento de adolescentes em homicídios no município de Formosa (PM-GO, 2018) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/4581) | homicídio doloso, um por um; Formosa; rua ou bairro; 2017 | SSP-GO | extraído (48 linhas em estudos-registros.csv) |
| Guimarães, O policiamento ostensivo no município de Itumbiara (PM-GO, 2018) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/941) | total de ocorrências; Itumbiara; 10 bairros | SSP-GO | não: só 17 ocorrências, sem dizer crime nem período |
| Mesquita, A importância da inteligência na atividade policial (PM-GO, 2018) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/1392) | crime organizado; por região policial; 2016 e 2017 | SSP-GO | não: não é cidade nem bairro, 15 casos |
| Félix, Análise de dados na prevenção da criminalidade (PM-GO, 2023) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/2618) | ocorrências graves; Goiânia; 25 bairros; 2023 | PM-GO | não: mistura crime com posse de arma e ações da polícia |
| Moreira, Patrulhamento da ROTAM e roubo e furto de veículos (PM-GO, 2023) | [abrir](https://dspace.pm.go.gov.br/server/api/core/bitstreams/0a0c4b03) | roubo e furto de veículo somados; 2018 a 2022 | SSP-GO | não: o gráfico diz Goiânia e o texto diz Goiás; 10.105 em 2018 não bate com os outros estudos de Goiânia |
| Sousa, Eficiência da ROTAM no combate a furtos e roubos de veículos (PM-GO, 2019) | [abrir](https://dspace.pm.go.gov.br/server/api/core/bitstreams/566194eb) | roubo de veículo mês a mês; Goiânia; 2017 e 2018 | SSP-GO | não: 2017 já entrou por outro estudo (4.875 aqui, 4.873 lá) |
| Almeida, Eficácia das estratégias de policiamento ostensivo (PM-GO, 2025) | [abrir](https://dspace.pm.go.gov.br/server/api/core/bitstreams/48f982e6) | 11 crimes; 2022 a 2024 | SSP-GO | não: a tabela diz Goiânia, mas os números são do estado (945 homicídios em 2024) |
| Ribeiro, Alta criminalidade nas periferias goianas (PM-GO, 2018) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/4175) | homicídio; Goiânia; 2013 a 2017 | Mapa da Violência | não: chama de periferia o total da cidade |
| Ribeiro, Enfrentamento ao tráfico na área do 28º BPM (PM-GO, 2023) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/3053) | apreensões de droga; Anápolis; 20 bairros; 2021 e 2022 | SSP-GO | não: não fica claro se conta ocorrência ou quantidade apreendida |
| Requisitos para manutenção da prisão em flagrante (PM-GO, 2018) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/1554) | prisões em flagrante; Goianésia; bairro; 2017 | SSP-GO | não: conta prisão, não crime |
| Mídia e criminalidade (PM-GO, 2018) | [abrir](https://dspace.pm.go.gov.br/handle/123456789/1848) | lista de bairros de Goiânia, sem número | site Onde Fui Roubado | não: relato de internauta e sem número |
| A atividade de inteligência e os homicídios em Inhumas (PM-GO, 2015) | [abrir](https://dspace.pm.go.gov.br/server/api/core/bitstreams/494048e8) | homicídio; Inhumas; bairros; 2012 a 2014 | SSP-GO | não: lista os bairros sem número |
| Atuação da PM nos crimes de Maria da Penha (PM-GO, 2018) | [abrir](https://dspace.pm.go.gov.br/server/api/core/bitstreams/9dd85a20) | violência doméstica; Porangatu; bairros; 2017 | PM-GO | não: só os bairros com mais casos de cada mês |
| Silva, relatório de Aparecida de Goiânia em 7 anos (PM-GO, 2023) | [abrir](https://dspace.pm.go.gov.br/server/api/core/bitstreams/f2864266) | roubo; Aparecida de Goiânia; 2017 a 2023 | PM-GO | não: gráfico sem rótulo e com saltos sem explicação |
| Policiamento orientado em Águas Lindas (PM-GO, 2018) | [abrir](https://dspace.pm.go.gov.br/server/api/core/bitstreams/fdca6dda) | homicídio, estupro, latrocínio e roubo; Águas Lindas; 1º trimestre de 2018 | PM-GO | não: roubo sem rótulo no gráfico; o resto já temos por ano |

### Conferência de estudos-registros.csv

Li as 48 linhas contra o anexo A do estudo. O anexo é a lista de todos os homicídios de Formosa em 2017, de vítimas adultas na maioria, e não só de adolescentes. Ficaram de fora a data de nascimento, a idade, o sexo, a arma e o número da casa ou lote. Quando a vítima tinha menos de 18 anos, ou não tinha idade informada, a linha ficou só com o bairro. O anexo repete um caso de 28/08; entrou uma vez. Não há coordenada. Em parte das linhas o minuto impresso é o número do mês (15h05 em maio): nelas ficou só a hora cheia.

### Varredura da PM-GO

O catálogo tem 5.529 itens. Foram baixados e lidos por programa todos os documentos (5.291 textos), procurando legenda de crime e linha com nome de bairro e número. Depois, abertos à mão os que tinham tabela. Os escaneados sem texto são 555; só os de título ligado a crime passaram por OCR.

### Bloqueados ou fora do ar

- Painel da SSP-GO (estatistica.ssp.go.gov.br): em manutenção.

### Mapas de pontos que valeria georreferenciar

- [Santos, Criminalidade em Goiânia (UFG, 2016)](http://repositorio.bc.ufg.br/tede/handle/tede/6604): homicídio por bairro em 5 mapas por faixa de cor, 2010 a 2014.

### Autores ou órgãos cujo banco valeria pedir

- Autor da UFG acima: planilha de homicídio, tráfico e latrocínio em 1.015 bairros de Goiânia, 2010 a 2014.
- Observatório de Segurança de Anápolis: crimes por bairro, 2017 em diante.

## MA

Foram triados cerca de 370 textos diferentes (485 PDFs, muitos repetidos entre UEMA, UFMA e o portal da PMMA). A tabela traz os que tinham crime por bairro, por área ou por cidade, e os que pareciam ter.

Em `cobertura`, no nível de bairro nada é `completo`: todo estudo lista só os maiores, só uma área ou só uma delegacia.

| estudo | link | crime, cidade, nível, anos | fonte do dado | extraído (n linhas) ou por que não |
|---|---|---|---|---|
| Fonseca, A cidade em gênero (UEMA) | https://repositorio.uema.br/jspui/handle/123456789/1539 | violência contra a mulher em via pública e em residência, São Luís, bairro, jan a jun/2019 | DEM | 224 linhas (Anexo A); faltam 368 dos 1.113 boletins |
| Furtado dos Santos, Batalhão de motopatrulhamento (UFMA/PMMA, 2023) | https://monografias.ufma.br/jspui/handle/123456789/7260 | roubo a comércio, transeunte, residência, veículo e coletivo, Grande São Luís, área de batalhão, 2021 e 2022 | CIOPS e 13º BPM | 127 linhas. 2022 soma igual ao total impresso nos 5 crimes; 2021 vem dos rótulos do gráfico, sem total para conferir. É área de batalhão, não bairro. O texto troca 324 por "vinte e oito": vale a tabela |
| Ramos, Mulheres e o direito à cidade (UNDB, 2020) | http://repositorio.undb.edu.br/handle/areas/300 | estupro e importunação sexual, São Luís, bairro, 2019 | DEAM | 47 linhas; soma bate (34 + 4 + 28). Estupro junta simples e qualificado. São inquéritos, não boletins |
| Soares, Área Itaqui-Bacanga (UFMA, 2025) | https://tedebc.ufma.br/jspui/handle/tede/7088 | medidas protetivas pedidas, São Luís, 15 maiores bairros, mar a jun de 2019, 2020 e 2021 | Vara da Mulher | 45 linhas. É pedido à Justiça, não crime registrado |
| Ferreira, Polícia comunitária e a 1ª USC (UEMA, 2018) | https://repositorio.uema.br/jspui/handle/123456789/2619 | roubos, tráfico e CVLI, área da 1ª USC, 2012 a set/2018 | PMMA | 35 linhas |
| CAOp-Crim, Relatório quantitativo (MPMA, 2017) | https://www.mpma.mp.br/arquivos/COCOM/arquivos/centros_de_apoio/caop_crim/RELATORIOS/DIAGNOSTICO_QUANTITATIVO_CRIMINALIDADE_1%C2%BA_SEMESTRE.pdf | roubo, lesão, estupro, 4 cidades; não letais nos 15 maiores bairros; roubo a coletivo por local, 1º sem/2017 | SSP-MA e SET | 38 linhas. O link respondeu 410 na conferência; há cópia no Internet Archive (18/10/2026) |
| Lima, Videomonitoramento (UEMA, 2025) | https://repositorio.uema.br/jspui/handle/123456789/5582 | homicídio doloso, São Luís, bairro, 2012 e soma 2012 a 2024 | SSP-MA | 21 linhas; a soma dos 10 dá os 1.131 do texto. João Paulo 2012 fora (10 no gráfico, 12 no texto) |
| Pereira, Gonçalves e Rodrigues (Caminhos de Geografia, 2023) | https://seer.ufu.br/index.php/caminhosdegeografia/article/view/68621 | crimes violentos contra mulheres, São Luís, bairro, soma 2014 a 2019 | IMESC | 15 linhas: só os 15 maiores de 262 bairros, 45% do total (40.187). Ver dúvidas |
| Pereira, Pacto pela Paz (UEMA, 2018) | https://repositorio.uema.br/jspui/handle/123456789/2622 | CVLI por tipo, 4 bairros, 2014 (2015 em diante é da outra frente) | SSP-MA | 13 linhas |
| Athayde, Violência no Maranhão (UFMA, 2019) | https://riufma.ufma.br/handle/123456789/3785 | CVLI, bairros citados no texto, 2014 | SSP-MA | 8 linhas |
| Ribeiro, Polícia comunitária na Coheb (UEMA, 2018) | https://repositorio.uema.br/jspui/handle/123456789/2597 | furto, roubo, tráfico, CVLI, Coheb, 2014, 2016, 2017 | SIGO | 9 linhas |
| Rocha e Sousa, Geografia da criminalidade (SBSR/INPE, 2009) | http://marte.sid.inpe.br/col/dpi.inpe.br/sbsr@80/2008/11.17.21.03.41/doc/835-842.pdf | roubo, São Luís, 3 maiores bairros, 2005 e jan a ago/2006 | CIOPS | 6 linhas. Os autores tinham 284 bairros |
| Pereira, Maiobão (UFMA/PMMA, 2023) | https://riufma.ufma.br/handle/123456789/7253 | furto e roubo de veículo, Maiobão, 2021 a 2023 | 22º BPM | 6 linhas |
| Rodrigues, Organizações criminosas na Cidade Olímpica (UEMA, 2020) | https://repositorio.uema.br/jspui/handle/123456789/2592 | roubo, Cidade Olímpica, 2018 e 2019 | CIOPS | 2 linhas. Homicídio fora: 13 e 27 no gráfico, 20 e 10 na tabela |
| Maranhão, Delegacia da Mulher de São Luís (UFMA, 2010) | https://riufma.ufma.br/items/3409b8cc-bafc-46b0-9aba-b10a1d3a2416 | 11 crimes, São Luís, cidade, 2008 | DEM | 11 linhas (Anexo A) |
| Sá Santos, Violência doméstica na pandemia (UEMA, 2022) | https://ead.pm.ma.gov.br/mod/resource/view.php?id=5414 | boletins da DEM, São Luís, cidade, 2019 a 2021 | DEM | 3 linhas |
| Machado, POP para violência doméstica (UFMA/PMMA, 2023) | https://ead.pm.ma.gov.br/mod/resource/view.php?id=4998 | violência doméstica, São João dos Patos, cidade, 2020 a out/2023 | 35º BPM | 4 linhas. Março de 2020 impresso "96"; o total 115 só fecha com 6. A DEM local tem outra série (73, 76, 82) |
| Silva, Violência doméstica em Bacabal (UFMA, 2023) | https://riufma.ufma.br/handle/123456789/7146 | violência doméstica por crime, Bacabal, cidade, 2019 e 2020 | DEAM e 15º BPM | 14 linhas |
| França da Silva, Assaltos a coletivos (UEMA) | https://repositorio.uema.br/jspui/handle/123456789/2736 | roubo a coletivo, 4 cidades, 2017 a 2019 | CIOPS | 12 linhas. Ver dúvidas |
| Aguiar, Roubo em Imperatriz (UFMA, 2024) | https://riufma.ufma.br/handle/123456789/8581 | roubo e roubo de motocicleta, Imperatriz, cidade, 2020 a 2023 | SIGMA | 8 linhas |
| DIIE, Tabelas da nota técnica (Prefeitura de São Luís, 2019) | https://diieseplan.saoluis.ma.gov.br/wp-content/uploads/2019/09/Tabelas-Nota-Viol%C3%AAncia.xlsx | homicídio, latrocínio, veículos, estupro, São Luís, 2013 a 2017 | SSP-MA e FBSP | 11 linhas |
| Bezerra, Espacialização da violência contra a mulher (UFMA) | https://tedebc.ufma.br/jspui/handle/tede/4115 | feminicídio, São Luís, 2013 e 2014 | SSP e SMDH | 2 linhas |
| CAOp-Crim, Assaltos a coletivos 2018 (MPMA) | https://web.archive.org/web/20190722182301/https://mpma.mp.br/arquivos/COCOM/arquivos/centros_de_apoio/caop_crim/ONIBUS_COLETIVOS/2018/ASSALTOS_A_COLETIVOS_2018.pdf | roubo a coletivo, Grande Ilha, 2010 a 2018 | SET | fora do CSV: soma das 4 cidades, sem separar. Valores: 361, 377, 260, 548, 477, 705, 562, 494, 672 |
| CAOp-Crim, coletivos 2019 e 2020, MVI 2020, feminicídio 2017 e 2019 (MPMA, no Internet Archive) | https://web.archive.org/web/20211117014701/https://www.mpma.mp.br/arquivos/CAOPCRIM/dados_estatisticas/coletivos/2019/2019_12_assaltos_coletivos.pdf | por mês, Grande Ilha ou estado | Batalhão Tiradentes, SSP | não: nada por bairro |
| Santos Júnior, Gestão do policiamento na RMGSL (UFPA, 2011) | https://www.ppgsp.propesp.ufpa.br/ARQUIVOS/teses_e_dissertacoes/dissertacoes/2011/201106%20-%20SANTOS%20J%C3%9ANIOR.pdf | homicídio, roubo e tráfico por bairro | CIOPS | não: o estudo só imprime índice por mil habitantes. Ver dúvidas, é o maior achado parado |
| Silva, Análise criminal na 2ª USC (UEMA, 2020) | https://repositorio.uema.br/jspui/handle/123456789/2744 | roubo em 11 bairros do Coroadinho, 2017 e 2018 | CIOPS | não: gráfico sem rótulo |
| Nunes, Polícia comunitária no Coroadinho (UEMA, 2021) | https://ead.pm.ma.gov.br/mod/resource/view.php?id=5185 | roubo e veículos no polo, 2015 a 2019 | PMMA | não: 34 e 29 roubos em 2017 e 2018, contra cerca de 190 e 215 do CIOPS na mesma área; parece só o que a USC atendeu |
| Calaça, Armas de fogo no 6º BPM (UEMA, 2022) | https://ead.pm.ma.gov.br/mod/resource/view.php?id=5227 | roubo a casa e comércio somados, área do 6º BPM, 2018 a 2020 (104, 106, 198) | CIOPS | não: dois crimes juntos e a área se sobrepõe à de Furtado dos Santos |
| Nascimento, 16º BPM (UFMA/PMMA, 2023) | https://ead.pm.ma.gov.br/mod/resource/view.php?id=5019 | roubo e furto somados, 12 cidades juntas, 2020 a 2022 | PMMA | não: não separa cidade nem furto de roubo |
| 20º BPM e o NASI (UEMA) | https://ead.pm.ma.gov.br/mod/resource/view.php?id=5086 | homicídio na área do 20º BPM, 2018 e 2019 | PMMA | não: CVLI de 2015 em diante é da outra frente |
| Masullo e outros, assaltos a coletivos (livro Crime e Território, UFJF) | https://www2.ufjf.br/noticias/wp-content/uploads/sites/2/2022/11/livro_crimeeterritorio.pdf | roubo a coletivo por bairro, 2018 e 2019 | Batalhão Tiradentes | não: só a ordem dos 10 maiores, sem número |
| Medina, Femini (UFMA, 2022) | https://tedebc.ufma.br/jspui/bitstream/tede/4423/2/AlessandraMedina.pdf | importunação sexual, 96 bairros, 2021 | SSP-MA | não: o texto só mostra o mapa |
| Silva, Violência contra a mulher em Timon (UFMA) | sem link permanente | bairro de residência, jul a dez/2005 | IML | não: percentual, e é onde a vítima mora |
| Cardoso Júnior, Policiamento preditivo (UFMA) | sem link permanente | 20 bairros com mais chamadas | CIOPS | não: todas as chamadas juntas |
| Silva (Marcos Paulo), Atendidas pela Patrulha Maria da Penha em Balsas (UEMA, 2024) | https://repositorio.uema.br/jspui/handle/123456789/2829 | 207 atendidas por bairro, Balsas, 2022 | Patrulha | não: atendimento |
| Passos (UFMA) e Loiola Junior (Imperatriz, UFMA, 2021), Patrulha Maria da Penha | https://monografias.ufma.br/jspui/bitstream/123456789/2542/1/GeorgePassos.pdf e https://tedebc.ufma.br/jspui/bitstream/tede/3832/2/EDISIODOOLOIOLAJUNIOR.pdf | assistidas por bairro | Patrulha | não: atendimento |
| Violência contra mulheres: perfil (RDG/USP, 2021) | https://revistas.usp.br/rdg/article/download/176806/174323 | bairros da Vara da Mulher | TJMA | não: percentual |
| Patrulha Maria da Penha em Pinheiro (Cadernos Cajuína, 2026) | https://v3.cadernoscajuina.pro.br/index.php/revista/article/download/3141/2491/9442 | cadastros por bairro | Patrulha | não: atendimento |
| Lima, Criminalidade em Grajaú (UFMA, 2024) | https://monografias.ufma.br/jspui/bitstream/123456789/8296/1/TCC_Anderson_2024.2.docx.pdf | percepção por bairro | questionário | não: questionário |
| Tese com pontos intrabairro (Centro, Madre Deus, Santo Antônio, Calhau) (UFMA) | sem link permanente | roubo por ponto | questionário | não: questionário |
| Poluição sonora por bairro, 2024 (UFMA) | sem link permanente | poluição sonora | boletins | não: fora dos crimes do mapa |
| Homicídios na Ilha em 2021 (REASE) | https://periodicorease.pro.br/rease/article/download/23647/14856 | homicídio, 119 bairros, 2021 | IML | não: ano já coberto pela lista de vítimas da outra frente |
| Favelas e territórios do crime (Geonordeste) | https://periodicos.ufs.br/geonordeste/article/download/18909/18294/83337 | CVLI por aglomerado, 2014 a 2019 | SSP-MA | não: aglomerado do IBGE, não bairro, e quase tudo já coberto |
| CVLI em São Luís: Espaço e Geografia, UnB 24139 e 36968, Caminhos 52280, Aracê, Martins Filho (UEMA 1332), IMESC crianças | https://periodicos.unb.br/index.php/espacoegeografia/article/view/44221 | CVLI por bairro, 2014 a 2018 | SSP-MA | não: mapa por faixa, percentual ou ordem dos bairros; 2015 em diante já coberto |
| CFO/PMMA no portal ead.pm.ma.gov.br: 5080, 5240, 5376, 5388, 5446, 5447, 5484 | https://ead.pm.ma.gov.br/mod/resource/view.php?id=5080 | CVLI em São Raimundo, Cidade Olímpica e outros | SSP-MA, PMMA | não: CVLI de 2015 em diante, questionário ou só estado |
| 3º BPM, relatório trimestral (PMMA, 2017) | https://pm.ssp.ma.gov.br/wp-content/uploads/2017/04/Estatisticas_3%C2%BA_BPM_-_1%C2%BA_TRIMESTRE.pdf | homicídio, armas, tráfico, Imperatriz, 1º tri 2016 e 2017 | 3º BPM | não: homicídio já está em data/ |
| SMDH, boletins 2014 e 2017 | http://smdh.org.br/wp-content/uploads/2016/06/catirina0dez2014.pdf | mortes violentas | imprensa e SSP | não: sem tabela por bairro |

### Dúvidas de qualidade

- **Pereira et al. (Caminhos de Geografia).** O Quadro 1 é coerente com o MPMA (o roubo pesa mais). A Tabela 1 do mesmo artigo diz que roubo é 2% e estupro 37%, o que não cabe nos dados oficiais. Usei o Quadro 1 e deixei a Tabela 1 fora.
- **Roubo a coletivo.** O CIOPS conta 264 casos na Grande Ilha em 2017 e o SET conta 494 (377 já no 1º semestre). As linhas do CIOPS estão como parciais. Não somar com as do SET.
- **Área de batalhão (Furtado dos Santos).** A área não segue o limite da cidade: o 22º BPM cobre Paço do Lumiar e Raposa; os demais, fora o 13º, foram postos em São Luís. O 40º atende também parte de São José de Ribamar.
- **Santos Júnior (2011).** Índice por mil habitantes e população por bairro permitem calcular o número de casos de roubo, homicídio e tráfico. A conta está em arquivo de trabalho, fora do estudos.csv, porque o estudo não imprime a contagem. Falta decidir se entra como estimativa.
- **Terminais e vias.** No MPMA há locais que não são bairro (Terminal Praia Grande, Terminal Cohama, Anel Viário). Em Ramos também (Avenida Litorânea, Campus da UEMA).

### Bloqueados

- https://www.researchgate.net/publication/338701773: insegurança no transporte público de São Luís (403).
- bdigital.ufp.pt: tese sobre linchamentos em São Luís.
- https://www.academia.edu/download/54618802/2017_Masullo_etalB.pdf: CVLI por bairro (pede login).
- https://www.mpma.mp.br/arquivos/COCOM/GráficosMortesViolentas2014.pdf e o relatório do 2º trimestre de 2015: fora do ar e sem cópia no Internet Archive. O informativo de feminicídio de 2018 não baixou.
- https://repositorio.pgsscogna.com.br/bitstream/123456789/51530/1/: violência doméstica na pandemia (404).
- Diretório de dissertações do PPGSP/UFPA: exige VPN.
- TJMA, bairros das vítimas 2012 a 2014 (https://www.tjma.jus.br/midia/cgj/noticia/408374/x): só percentuais.

### Mapas de pontos

- Ramos (UNDB), p. 74 e 75: mapas de calor de estupro, 2014 a 2017, sem coordenada.
- Medina (UFMA): planilha com latitude e longitude de 96 bairros (importunação sexual, 2021), mostrada só em imagem.
- REASE 23647, Figura 1: pontos das mortes de 2021, sem coordenada.

### Autores e órgãos para pedir a base

- Rocha e Sousa (UEMA): roubo em 284 bairros, 2005 e 2006.
- Santos Júnior (UFPA): homicídio, roubo e tráfico por bairro, 2011.
- Soares (UFMA): 11.350 medidas protetivas por bairro.
- Masullo (UEMA/IMESC): roubo a coletivo por bairro, 2018 e 2019.
- Medina (UFMA): importunação sexual por bairro, 2021.
- 13º BPM: a mesma "Análise estatística da Grande São Luís" de outros anos.

### Pista fora dos estudos

O site https://crimebrasil.com.br/metodologia diz ter ocorrências com bairro da SSP-MA e da SSP-TO, vindas de publicação oficial. A página de Timon mostra 279 furtos no Parque Piauí em 2025. Não baixei nada de lá: vale achar a fonte oficial que ele usa.

### Buscas feitas

- Repositórios UEMA, UFMA (riufma, monografias, tedebc), UNDB, portal ead.pm.ma.gov.br (ids 4969 a 5506), Oasis, MPMA no Internet Archive.
- 10 consultas pagas nesta etapa (6 serper, 4 scholar), por Imperatriz, Caxias, Timon, Codó, Balsas, Bacabal, Santa Inês e São Luís: nenhum estudo novo com número por bairro. As da etapa anterior estão em E/notas/a9df99e9a50b17be8.md.

## MS

| Estudo | Link | Crime, cidade, nível, anos | Fonte do dado | Resultado |
|---|---|---|---|---|
| Figueiredo, A (in)segurança urbana e as novas formas de morar em Dourados (UFGD, 2016) | [abrir](http://repositorio.ufgd.edu.br/jspui/handle/prefix/1430) | roubo, homicídio doloso, furto; Dourados; bairro e cidade; 2006 a 2014 | SIGO-MS | extraído (67 linhas) |
| Reis, Violência e desenvolvimento local: criminalidade entre jovens em Campo Grande (UCDB, 2013) | [abrir](https://interacoes.ucdb.br/interacoes/article/view/198) | homicídio doloso; Campo Grande; bairro; 2006 a 2007 | SIGO-MS | extraído (14 linhas) |
| Santos, Crimes transfronteiriços em cidades gêmeas do Mato Grosso do Sul (UFGD, 2016) | [abrir](http://repositorio.ufgd.edu.br/jspui/handle/prefix/1433) | furto de veículo, roubo de veículo; Mundo Novo; cidade; 2011 a 2015 | SIGO-MS | extraído (6 linhas) |
| Leal, A violência de gênero na cidade de Três Lagoas-MS (UFMS, 2023) | [abrir](https://repositorio.ufms.br/handle/123456789/6413) | lesão corporal contra a mulher, vias de fato contra a mulher, ameaça contra a mulher, injúria, calúnia ou difamação contra a mulher, estupro (vítima mulher) e mais 3; Três Lagoas; cidade; 2019 a 2022 | Polícia Civil de MS (Delegacia da Mulher de Três Lagoas) | extraído (32 linhas) |
| Milani e Lima, A geografia e a violência de gênero: um olhar a partir de Três Lagoas (UEPG, 2020) | [abrir](https://revistas2.uepg.br/index.php/rlagg/article/view/15385) | ameaça contra a mulher; Três Lagoas; cidade; 2017 | Polícia Civil de MS (Delegacia da Mulher de Três Lagoas) | extraído (1 linhas) |
| Ruis, A espacialização da criminalidade e as mulheres encarceradas na cidade de Três Lagoas (UFMS, 2012) | [abrir](https://repositorio.ufms.br/handle/123456789/1670) | tráfico de drogas, furto, violência doméstica, roubo, homicídio doloso; Três Lagoas; bairro e cidade; 2010 a 2012 | PMMS, 2º BPM | extraído (109 linhas) |
| Gomes, Violência doméstica contra a mulher em região de fronteira, Brasil/Bolívia, na cidade de Corumbá-MS (UFMS, 2011) | [abrir](https://repositorio.ufms.br/handle/123456789/1761) | violência doméstica; Corumbá; cidade; 2009 a 2010 | Polícia Civil de MS (Delegacia da Mulher de Corumbá), via Capital do Pantanal | extraído (2 linhas) |
| Moscardi e Carvalho, A produção do espaço frente ao fenômeno da insegurança urbana em Aquidauana-MS (Revista Pantaneira, UFMS, 2021) | [abrir](https://trilhasdahistoria.ufms.br/index.php/revpan/article/view/13178) | roubo, furto, homicídio doloso, tráfico de drogas; Aquidauana; cidade; 2007 a 2017 | Polícia Civil de MS (SIGO) | extraído (37 linhas) |
| Moscardi e Carvalho, A produção do espaço frente ao fenômeno da insegurança urbana em Aquidauana-MS (Revista Pantaneira, UFMS, 2021) | [abrir](https://trilhasdahistoria.ufms.br/index.php/revpan/article/view/13178) | furto; Aquidauana; bairro; 2017 | Delegacia Regional de Polícia Civil de Aquidauana | extraído (34 linhas) |
| Rodrigues, Ponta Porã: segurança e violência (UFMS, 2015) | [abrir](https://repositorio.ufms.br/handle/123456789/2493) | homicídio doloso, furto, roubo, uso ou porte de drogas; Bela Vista, Campo Grande, Coronel Sapucaia, Corumbá, Paranhos, Ponta Porã, Porto Murtinho, Três Lagoas; cidade; 2010 a 2013 | SEJUSP-MS | extraído (90 linhas) |
| Silva, Aplicação de mineração de dados em violência doméstica em Campo Grande (UFMS, 2023) | [abrir](https://repositorio.ufms.br/handle/123456789/6377) | violência doméstica; Campo Grande | PCMS | não: amostra de 555 registros |
| Moura, Violência doméstica em Três Lagoas, 2020 a 2022 (UFMS, 2023) | [abrir](https://repositorio.ufms.br/handle/123456789/7233) | violência doméstica; Três Lagoas | PMMS | não: é o projeto, sem resultado |
| Moscardi, Produção do espaço e insegurança urbana em Aquidauana (UFMS, 2022) | [abrir](https://repositorio.ufms.br/handle/123456789/5327) | furto, roubo, homicídio e tráfico; Aquidauana; 2007 a 2021 | SIGO | não: gráficos sem rótulo; os números vieram do artigo de 2021 |
| Vasconcellos, Segurança pública na fronteira: cidades gêmeas de MS (UFMS, 2025) | [abrir](https://repositorio.ufms.br/handle/123456789/12015) | roubo de veículo e apreensões; Mundo Novo, Ponta Porã e Corumbá; 2020 a 2024 | SEJUSP-MS | não: já temos |
| Silva, As mortes na fronteira e as fronteiras da morte: homicídios e drogas na fronteira Brasil-Paraguai (UFGD, 2020) | [abrir](http://repositorio.ufgd.edu.br/jspui/handle/prefix/4515) | homicídio; fronteira | notícias | não: levantado em notícia |
| Cardoso Filho, Homicídios nas terras indígenas em Dourados (UFGD, 2022) | [abrir](http://repositorio.ufgd.edu.br/jspui/handle/prefix/5327) | homicídio; Dourados; 2016 a 2020 | SEJUSP-MS | não: a cidade já temos; a terra indígena só em percentual |
| Pedreira, O feminicídio nas cidades-gêmeas fronteiriças de Mato Grosso do Sul, 2015 a 2021 (UFGD, 2023) | [abrir](http://repositorio.ufgd.edu.br/jspui/handle/prefix/5787) | feminicídio | processos | não: processos escolhidos |
| Crime, violência e fronteira no MS (REED, 2023) | [abrir](https://revistareed.emnuvens.com.br/reed/article/view/776) | homicídio; cidades de fronteira; 2018 a 2021 | SEJUSP-MS | não: já temos |
| Imagens da Bolívia nos jornais de Corumbá (UFMS) | [abrir](https://ppgefcpan.ufms.br/files/2016/01/Livia-Galharte-Gaertner.pdf) |  |  | não: não trata de crime |
| Dinâmicas da violência no território brasileiro: Mato Grosso do Sul (Ipea, 2026) | [abrir](https://repositorio.ipea.gov.br/bitstreams/9312f03e-3949-4e80-af0a-2f202e64b425/download) | homicídio; estado | SIM | não: nada além do que data/MS tem |

### Qualidade

- Ruis (Três Lagoas, 2011): os números vêm dos rótulos dos gráficos, só de boletins da PM. A soma mensal de 2011 dá 365 roubos e 2.494 furtos; o estudo imprime 364 e 2.492, que foi o que entrou. As figuras 16 e 21 trazem outro total para janeiro a junho de 2011 (167 e 1.167, contra 182 e 1.271 na soma dos meses) e não foram usadas. Em Santa Terezinha, o gráfico diz 4 homicídios e o texto diz 3; ficou 4.
- Ruis e Rodrigues batem bem em 2011: 27 homicídios em Corumbá nos dois, 693 e 695 roubos. Para Corumbá ficou o Rodrigues.
- Rodrigues: a tabela 4 e a 11 batem em 2012. Corumbá tem 594 roubos numa tabela e 593 na outra; ficou 594.
- Moscardi e Carvalho (Aquidauana): o gráfico de furto por bairro de 2017 soma 475, igual aos percentuais do texto, mas a série da cidade traz 430. O furto de 2016 ficou fora: o artigo diz 519 e o gráfico da dissertação mostra perto de 100. Homicídio e tráfico só até 2014, porque depois já temos.
- Leal (Três Lagoas): conta só a Delegacia da Mulher. Em 2020, importunação sexual e medida protetiva não têm janeiro, e a linha começa em fevereiro. Em 2022, só janeiro a abril. "Estupro" inclui tentativa. Feminicídio ficou fora, porque já temos.
- Gomes (Corumbá, 2009 e 2010): número de notícia citada no estudo.
- Figueiredo (Dourados): a soma dos bairros bate com a figura 4. Em Ponta Porã, Santos (UFGD, 2016) só dá a soma de 2011, 2013 e 2015, e não entrou.
- Conferidos por imagem contra o PDF: Figueiredo (figura 5, tabelas 6 e 7), Ruis (13 figuras), Leal (4 gráficos) e Moscardi e Carvalho (3 gráficos).

### Bloqueados ou fora do ar

- [Violência doméstica contra a mulher em Campo Grande (RSD, 2021)](https://rsdjournal.org/rsd/article/view/22637): o site pede verificação do navegador.
- [Situação da violência doméstica em Campo Grande (UFMS, 2017)](https://repositorio.ufms.br/handle/123456789/3167): o repositório deu erro.
- [Violência doméstica e medidas protetivas na pandemia em Corumbá (Revista GeoPantanal, 2023)](https://periodicos.ufms.br/index.php/revgeo/article/view/18781): site fora do ar.
- [Violência contra a mulher na fronteira Brasil-Bolívia (UFMS, 2023)](https://repositorio.ufms.br/jspui/retrieve/0257a638-e040-4b91-b52f-3e8620f7e540): não aberto.
- Vulnerabilidade ao homicídio: mortes violentas em Campo Grande (2006): sem texto na internet.

### Mapas de pontos que valeria georreferenciar

- [Ruis (UFMS, 2012)](https://repositorio.ufms.br/handle/123456789/1670): figuras 11, 14, 19 e 24, com tráfico, homicídio, roubo e furto de Três Lagoas em 2011. O de violência doméstica (figura 8) fica fora.

### Autores ou órgãos cujo banco valeria pedir

- PMMS, 2º BPM: boletins de Três Lagoas por bairro, 2010 a 2012.
- Delegacia Regional de Aquidauana: furto por bairro, 2007 a 2021.

### Buscas feitas

- OasisBR: homicídio, furto, roubo e violência doméstica em Campo Grande, Dourados, Três Lagoas, Corumbá e Ponta Porã.
- Google Acadêmico: os mesmos temas, mais regiões urbanas de Campo Grande, Naviraí, Nova Andradina, Coxim e Paranaíba. As últimas não trouxeram estudo novo.

## PB

Anos com morte violenta por bairro de João Pessoa já publicados na origin/main: 2012 e 2013. O resto do CSV é novo.

| estudo | link | crime, cidade, nível, anos | fonte do dado | extraído (n linhas) ou por que não |
|---|---|---|---|---|
| Santos, Violência doméstica na cidade de João Pessoa: análise por bairro (UFPB) | https://repositorio.ufpb.br/jspui/handle/123456789/13979 | violência doméstica (DEAM), João Pessoa, 58 bairros, 2017 | DEAM | 60 linhas. 1.065 casos por bairro, soma confere; lesão (576) e estupro (35) só para a cidade |
| Diniz e Moura (org.), Ensaios sobre a violência em João Pessoa (UFPB) | https://www.pensamientopenal.com.ar/system/files/2017/04/doctrina45173.pdf | CVLI, João Pessoa, bairro, 2011 e 2015 | SEDS-PB | 106 linhas. 2011 soma 593 de 594 impressos; 2015 soma 470, fecha |
| Chaves, Geoprocessamento no mapeamento criminal (UFPB, 2014) | https://repositorio.ufpb.br/jspui/handle/123456789/657 | CVLI, João Pessoa, bairro, 2012 e 2013 | SEDS-PB | 0 linhas. As 107 repetiam a main (`data/PB/crimes-por-bairro-2012.csv` e `-2013.csv`) e foram retiradas: 105 iguais e 2 de "Ponta do Seixas", que lá tem outra grafia |
| Lima, A segurança pública e a criminalidade violenta em João Pessoa (UFPB, 2011) | https://repositorio.ufpb.br/jspui/handle/tede/7264 | morte por agressão, 16 bairros, 2006 a 2009; roubo a transeunte, furto e furto em residência na cidade, 2000 a 2008; roubo por tipo em 2009 | saúde (SIM) e PM/CIOP | 64 linhas de bairro mais a série da cidade. O 2009 conta só a PM/CIOP |
| Silva e Silva, A geografia do crime: CVLI em João Pessoa (UFPB, 2019) | https://repositorio.ufpb.br/jspui/handle/123456789/16029 | CVLI, 16 bairros, soma do período | SEDS-PB | 16 linhas |
| Anjos Junior, tese (UFPB, 2021) | https://repositorio.ufpb.br/jspui/handle/123456789/22705 | furto e roubo de veículo, João Pessoa, por ano, 2017 a 2019; 7 crimes somados no triênio | PM-PB | linhas só da cidade: por bairro o estudo dá apenas taxa |
| Sena (UFPB, 2019) | https://repositorio.ufpb.br/jspui/handle/123456789/16219 | roubo a transeunte, João Pessoa, 2012 a 2017; área do Varadouro e centro, 2016 a 2018 | SEDS-PB | cidade por ano e 8 linhas da área central |
| Sousa, Estamos à mercê de bandidos: roubo e furto em Cajazeiras (UFCG, 2024) | https://dspace.sti.ufcg.edu.br/handle/riufcg/43097 | roubo e furto, Cajazeiras, bairro por ano, 2019 a 2022; municípios do 6º BPM por crime | 6º BPM | 98 linhas de bairro lidas dos mapas, cuja legenda tem um valor por cor. Somas: roubo 55, 44, 33, 29 (impresso 55, 45, 34, 29); furto 49, 31, 46, 37 (impresso 49, 32, 46, 37) |
| Souza, Violência homicida: uma análise empírica (UEPB, 2014) | https://repositorio.uepb.edu.br/handle/123456789/75676 | homicídio, Campina Grande, bairro, 2010 a 2012 | Polícia Civil | 155 linhas. Somas 188 de 189, 174 de 175 e 170 de 170 |
| Silva, Violência epidêmica e homicídios: Campina Grande (UEPB) | https://repositorio.uepb.edu.br/handle/123456789/35474 | homicídio, Campina Grande, bairro, 2013 | Polícia Civil | 51 linhas, soma 161 |
| Targino, Mapa da violência em Campina Grande em 2017 (UEPB) | https://repositorio.uepb.edu.br/handle/123456789/40015 | CVLI, Campina Grande, bairro, 2017 | Polícia Civil | 45 linhas, soma 151 de 154 |
| Araújo (UEPB) | https://repositorio.uepb.edu.br/handle/123456789/35465 | homicídio, Campina Grande, cidade, 2005 a 2009 | Polícia Civil | só cidade |
| Barros, Armas de fogo x homicídios em Santa Rita (UEPB) | https://repositorio.uepb.edu.br/handle/123456789/35408 | homicídio, Santa Rita, 16 bairros, soma de 2014 a 2016 | Polícia Civil | 16 linhas, soma 311 |
| Gualberto, CVLI nos bairros com mais ocorrências em João Pessoa (UEPB) | https://repositorio.uepb.edu.br/handle/123456789/35397 | CVLI, João Pessoa, 20 bairros, 2014 e 2015 | SEDS-PB | 20 linhas de 2014. As 20 de 2015 saíram porque o livro da UFPB traz o ano completo com os mesmos valores |
| Alves, A instalação de UPS nos bairros de João Pessoa (UFPB, 2017) | https://repositorio.ufpb.br/jspui/handle/123456789/1743 | CVLI, bairros com UPS, 2010 e 2011 | SEDS-PB | 2010 ficou; as 5 linhas de 2011 repetiam o livro e saíram |
| Prazeres Júnior, Mandacaru (UEPB) | https://repositorio.uepb.edu.br/handle/123456789/70656 | CVLI, Mandacaru, 2011 | SEDS-PB | linha de 2011 retirada: igual ao livro |
| Neves, Tempo resposta do rádio patrulhamento (UEPB) | https://repositorio.uepb.edu.br/handle/123456789/37934 | CVLI, 4 bairros de João Pessoa, 2023 | PM-PB | 4 linhas |
| Gomes, A apropriação feminina dos espaços públicos no Centro Histórico (UFPB) | https://repositorio.ufpb.br/jspui/handle/123456789/36210 | CVLI de mulheres, João Pessoa, bairro, 2011 a 2020 | SEDS-PB | 64 linhas, soma 140 |
| Souza, Um olhar geográfico na análise espacial da criminalidade no bairro de Mangabeira (UFPB, 2016) | http://plone.ufpb.br/ccblg/contents/documentos/bacharelado/tccs/emanuel-rogerio-santos-de-souza.pdf | roubo por tipo, Mangabeira, por ano, 2013 a 2015 | SESDS-PB (NACE) | 21 linhas. Somas 378, 565 e 980 batem nos dois quadros |
| Aguiar, Violência no bairro de Valentina (UFPB, 2017) | http://plone.ufpb.br/ccblg/contents/documentos/bacharelado/trabalhos-de-conclusao-de-curso-2017.1/francisco-jacinto-batista-de-aguiar.pdf | roubo por tipo em Valentina, 2012 a 2016; CVP nos 10 bairros com mais casos, janeiro a abril de 2013 e 2014; homicídio em 9 bairros, janeiro a setembro de 2009; CVLI de Valentina em 2016 | SESDS-PB e PM-PB | 55 linhas. Somas batem; o CVLI de Valentina de 2011 a 2015 é igual ao das outras fontes e não foi repetido. O pedaço de 2017 ficou fora porque o estudo não diz o mês final |
| Sousa, M. P. F., Homicídios na região metropolitana de João Pessoa (UFPB, 2015) | https://bibliotecadigital.mj.gov.br/handle/1/4401 | roubo e furto por tipo, área da 9ª Delegacia (Mangabeira), 2014 | Polícia Civil da PB | 10 linhas: 3.468 roubos e 1.367 furtos, somas batem. É a soma dos bairros da delegacia. O registro na delegacia dá bem mais que os 565 roubos do bairro no 190 (NACE): são fontes diferentes, não somar. CVLI por bairro de 2012 e 2013 já temos |
| Anjos Junior et al., artigo (TPA, 2021) | https://periodicos.ufpb.br/index.php/tpa/article/view/50891 | furto e roubo de veículo, Grande João Pessoa, 2017 a 2019 | PM-PB | fora: bairro só em taxa e totais da região metropolitana somada |
| Rolim (UFCG, 2019) | https://dspace.sti.ufcg.edu.br/handle/riufcg/11721 | roubo, furto, homicídio e tráfico, 2010 a 2018 | 6º BPM | fora: homicídios bem acima do oficial de Cajazeiras (18 contra 7 em 2012), provavelmente é a área toda do batalhão; 2015 soma 335 contra 324 impressos |
| Oitizeiro (UFPB) | https://repositorio.ufpb.br/jspui/handle/123456789/17506 | homicídio no bairro, 2012 a 2016 | SEDS-PB | fora: gráfico sem rótulo |
| Homicídios em Campina Grande (UEPB) | https://repositorio.uepb.edu.br/handle/123456789/74523 | 448 homicídios, 2008 a 2011 | Polícia Civil | fora: região só em taxa; a cidade o SIM já cobre |
| Homicídios em Campina Grande, 2012 (UEPB) | https://repositorio.uepb.edu.br/handle/123456789/35436 | homicídio | Polícia Civil | fora: bairro só em porcentagem |
| Delegacia do Turista (UEPB) | https://repositorio.uepb.edu.br/handle/123456789/35415 | 66 roubos e 103 furtos, João Pessoa, 2014 | Polícia Civil | fora: só turistas e sem bairro |
| UEPB 35413 | https://repositorio.uepb.edu.br/handle/123456789/35413 | violência, João Pessoa | IPEA | fora: a tabela só diz quantos bairros há |
| Lucena, violência doméstica em João Pessoa (UFPB) | https://repositorio.ufpb.br/jspui/handle/tede/6568 | DEAM, 2002 a 2007 | DEAM | fora: mapas de risco, sem contagem |
| Artigo da RESS, João Pessoa, 2011 a 2016 | https://www.scielo.br/j/ress/a/5R56R6sbP4998QvghjjbpbH/ | homicídio | SIM | fora: só coeficiente em mapa |
| Sousa (UFPB) | https://repositorio.ufpb.br/jspui/handle/tede/7269 | infração de adolescentes | Justiça | fora: porcentagem |
| UFPB 8118 | https://repositorio.ufpb.br/jspui/handle/tede/8118 | homicídio por município, 2011 a 2013 | SEDS-PB | fora: já temos |
| Anuário SESDS 2024 | https://paraiba.pb.gov.br | CVP e CVLI | SESDS | fora: por cidade já temos, e os bairros aparecem somados em grupos (Manaíra e Gramame, 243 roubos) |
| Anuário SESDS 2019 | https://paraiba.pb.gov.br | CVLI e CVP | SESDS | fora: sem bairro |
| José Pinheiro, tráfico (UEPB, 2014) | https://repositorio.uepb.edu.br/handle/123456789/40241 | tráfico, 2001 a 2011 | iniciação científica | fora: tráfico (62) e homicídio (43) de 2001 a 2011 contam os casos que os autores acharam, sem dizer a base; é pouco perto dos 11 homicídios que a polícia conta no bairro só em 2010 |
| Territorialização do tráfico em Campina Grande (UEPB, 2021) | https://repositorio.uepb.edu.br/handle/123456789/54954 | tráfico | notícias | fora: bairros mais citados na imprensa, sem contagem oficial |
| Violência contra a mulher no Acácio Figueiredo (UEPB, 2014) | https://repositorio.uepb.edu.br/handle/123456789/55065 | violência doméstica, Campina Grande, janeiro a julho de 2010 | DEAM | fora: soma da cidade em sete meses, com texto truncado |
| Artigo da NUMOL, Campina Grande, 2012 | https://ojs.revistadcs.com/index.php/revista/article/view/2114 | lesão corporal | NUMOL | fora: amostra |
| CEAV, Campina Grande, 2007 a 2012 (UFGD) | https://ojs.ufgd.edu.br/movimentacao/ | atendimento a vítimas | CEAV | fora: atendimento, não crime |
| Jaci Sousa, tráfico em Cajazeiras (UFCG, 2017) | https://dspace.sti.ufcg.edu.br/handle/riufcg/6623 | presos por tráfico | presídio | fora: bairro onde a pessoa morava |
| Influência das drogas nos homicídios de Campina Grande (UEPB, 2014) | https://repositorio.uepb.edu.br/handle/123456789/35450 | homicídio por motivo, Campina Grande, 2009 a 2013 | Polícia Civil | fora: só cidade, em pares de anos (OCR) |
| Homicídio e violência doméstica em Campina Grande (UEPB, 2013) | https://repositorio.uepb.edu.br/handle/123456789/35451 | homicídio por mês e sexo, Campina Grande, 2009 a 2012 | Polícia Civil | fora: só cidade, já coberta (138, 189, 173 e 159) |
| Motivações dos homicídios em Campina Grande (UEPB) | https://repositorio.uepb.edu.br/handle/123456789/75691 | 339 homicídios, janeiro de 2012 a novembro de 2013, por região | Polícia Civil | fora: só região; os mesmos anos já entraram por bairro |
| CVLI (UEPB, 2014) | https://repositorio.uepb.edu.br/handle/123456789/75684 | homicídio, estado e municípios | SIM | fora: sem bairro (OCR) |
| Vulnerabilidade da segurança em Campina Grande (UEPB, 2014) | https://repositorio.uepb.edu.br/handle/123456789/75694 | texto | - | fora: sem bairro (OCR) |
| Dantas, economia do crime (UFPB, 2021) | https://repositorio.ufpb.br/jspui/handle/123456789/21531 | homicídio, suicídio e acidente por arma de fogo, Brasil; efeito de presídios federais | SIM | fora: lido até a p. 77. As 7 tabelas são médias, pesos e taxas de modelo econômico, sem contagem por bairro nem por cidade |
| Veloso, Homicídios dolosos em João Pessoa (UEPB, 2017) | https://repositorio.uepb.edu.br/handle/123456789/74556 | homicídio doloso, João Pessoa, 2015: 424 vítimas | Polícia Civil (inquéritos) | fora: lido até a p. 110. O bairro só sai em mapa de calor e é o de moradia da vítima (369 moradoras), não o do crime; o texto dá só Oitizeiro (21) e Varjão (10). O CVLI de 2015 por bairro já está completo pelo livro da UFPB |
| Lucena et al., violência doméstica em João Pessoa (Cad. Saúde Pública, 2012) | https://www.scielo.br/j/csp/a/J6st69ybDKfNyYfMbmBgZMF/ | 2.836 ocorrências, 2002 a 2005 | DEAM | fora: bairro só em mapa de risco |
| Freitas et al., Uma década de mortes por homicídio em João Pessoa (2011) | http://www.de.ufpb.br/~ronei/Freitas2011AnaliseEspacial_MortesViolentas_Homicidios.pdf | homicídio, bairro, 2001 a 2010 | SIM | fora: só mapa de risco |
| Violência doméstica e qualidade de vida em João Pessoa (UFPB) | https://repositorio.ufpb.br/jspui/handle/tede/7971 | questionário, 2015 | entrevista | fora: amostra |
| Oliveira, J. V., adolescentes em conflito com a lei em João Pessoa (UFPB, 2017) | http://plone.ufpb.br/ccblg/contents/documentos/bacharelado/trabalhos-de-conclusao-de-curso-2017.1/jairo-vidal-de-oliveira.pdf | atos infracionais | - | fora: sem número por bairro |
| Assistência à mulher em João Pessoa (UFPB) | https://bibliotecadigital.mj.gov.br/handle/1/4404 | violência doméstica | - | fora: sem número por bairro |
| Homicídios em Alagoas, Pernambuco e Paraíba (Gajop, 2016) | https://bibliotecadigital.mj.gov.br/handle/1/3112 | homicídio, 11 cidades | 126 entrevistas | fora: li resumo, listas e sumário (p. 1 a 9 de 215). As tabelas são de renda, moradia e escola; homicídio só em taxa por município, 2014 |
| Interface desenvolvimento e segurança na Paraíba (UEPB) | https://repositorio.uepb.edu.br/bitstreams/7d632e26-ed70-41d4-99be-c163d9475c20/download | homicídio, estado | SIM | fora: só estado |

Abertos e sem número aproveitável (só estado, taxa, mapa por faixa ou entrevista): UFCG 12074, 12669, 17224, 28721, 29485, 29521, 33867, 34919, 38978, 4364, 6846, 6911 e 7068; UEPB 35992, 43982, 54891, 61251, 66680, 75672 e 75928; UFPB 808, 1280, 17137, 17979, 24017, 26351, 35317 e 36585; Unicap 3365; Unifip 4479; GVAA 11049; Cesrei; Arace 87; RDCS 7813.

Fora do tema apesar da busca: UFPB 21854 (é da Bahia), 32091, 36970 e tede 5821; PM-CE 1275.

Conferidos contra o PDF: Souza 75676 (quadro 1), Lima 7264 (tabela 24), Targino 40015 (figura 7), Gomes 36210 e Santos 13979 (linha a linha) e Silva e Silva 16029.

### Limpeza feita no CSV

- Saíram as 107 linhas de Chaves (UFPB 657), CVLI por bairro de João Pessoa em 2012 e 2013: já estão na main.
- Saíram 26 linhas iguais às do livro da UFPB: 20 de Gualberto (2015), 5 de Alves (2011) e 1 de Prazeres Júnior (2011).
- Em Lima (tede 7264) "Mangabeira I" virou Mangabeira: a tabela fala do bairro inteiro.
- Grafias unidas: "Muçumago" virou Muçumagro e "Planalto da Boa Esperança" virou Planalto Boa Esperança.

### Bloqueados ou fora do ar

- UEPB 11026 e 17125: a página responde com erro.
- https://core.ac.uk/download/738601881.pdf: bloqueado (403).
- https://periodicos.unipe.br/index.php/interscientia/article/view/84/80 (403) e https://derechoycambiosocial.org/index.php/revista/article/download/25/96 (sem resposta): violência contra a mulher.
- UEPB 35398: o PDF não tem texto legível, só códigos de fonte.

### Mapas de pontos que valeria georreferenciar

- Livro da UFPB (doctrina45173): CVLI de João Pessoa em 2015 (p. 141), Cristo Redentor 2013 a 2015 (p. 151) e Indústrias 2013 a 2015 (p. 154).

### Autores ou órgãos cujo banco valeria pedir

- PM-PB: ocorrências com latitude e longitude, 2017 a 2019, usadas por Anjos Junior (UFPB 22705 e TPA 50891). Tem roubo, furto e veículo de João Pessoa.
- NACE da SESDS-PB: roubo por tipo, bairro e mês desde 2012. Os TCCs de Mangabeira e Valentina mostram que o núcleo entrega por bairro; pedir os outros 62.
- 6º BPM (Cajazeiras): roubo e furto por rua, 2019 a 2022 (UFCG 43097).
- DEAM de João Pessoa: violência doméstica por bairro, 2002 a 2007 (tede 6568) e 2017 (UFPB 13979).

### Buscas feitas

Repositórios da UFPB, UEPB e UFCG, SciELO, CORE e buscador, com homicídio, CVLI, roubo, furto, tráfico e violência doméstica por bairro em João Pessoa, Campina Grande, Santa Rita, Cajazeiras e Patos. Nesta etapa: 40 consultas pagas (somadas às de Alagoas), OpenAlex, OASIS e BDTD, a lista de TCCs de Geografia da UFPB e a biblioteca digital do Ministério da Justiça. As duas últimas rodadas não trouxeram estudo novo com número por bairro na Paraíba.

## PE

CSV: 16878 linhas.

| estudo | link | crime, cidade, nível, anos | fonte do dado | extraído (n linhas) ou por que não |
|---|---|---|---|---|
| Condepe/Fidem e SDS-PE, Anuário da criminalidade 2011 | http://www.sds.pe.gov.br/images/media/Anuario_da_criminalidade/Anu%C3%A1rio%20da%20Criminalidade%202011.pdf | roubo por tipo, homicídio, latrocínio, lesão com morte, 185 cidades, 2007 | SDS-PE | **extraído (1666 linhas)**. Tabelas 1.2, 2.1 e 2.4 |
| Condepe/Fidem e SDS-PE, Anuário da criminalidade 2012 | http://www.sds.pe.gov.br/images/media/Anuario_da_criminalidade/Anu%C3%A1rio%20da%20Criminalidade%202012.pdf | o mesmo, 2011 | SDS-PE | **extraído (1666 linhas)**. Idem |
| Condepe/Fidem e SDS-PE, Anuário da criminalidade 2013 | http://www.sds.pe.gov.br/images/media/Anuario_da_criminalidade/Anu%C3%A1rio%20da%20Criminalidade%202013.pdf | o mesmo, 2012 | SDS-PE | **extraído (1666 linhas)**. Idem |
| Condepe/Fidem e SDS-PE, Anuário da criminalidade 2014 | http://www.sds.pe.gov.br/images/media/Anuario_da_criminalidade/Anu%C3%A1rio%20da%20Criminalidade%202014.pdf | o mesmo, 2013 | SDS-PE | **extraído (1666 linhas)**. Idem. 1.069 roubos sem município no próprio anuário |
| Condepe/Fidem e SDS-PE, Anuário da criminalidade 2015 | http://www.sds.pe.gov.br/images/media/Anuario_da_criminalidade/Anu%C3%A1rio%20da%20Criminalidade%202015.pdf | o mesmo, 2014 | SDS-PE | **extraído (1666 linhas)**. Idem |
| Condepe/Fidem e SDS-PE, Anuário da criminalidade 2016 | http://www.sds.pe.gov.br/images/media/Anuario_da_criminalidade/Anu%C3%A1rio%20da%20Criminalidade%202016.pdf | roubo por tipo, 185 cidades, 2015 | SDS-PE | **extraído (1111 linhas)**. Tabela 1.2 |
| Condepe/Fidem e SDS-PE, Anuário da criminalidade 2017 | http://www.sds.pe.gov.br/images/media/Anuario_da_criminalidade/Anu%C3%A1rio%20da%20Criminalidade%202017.pdf | roubo por tipo, 185 cidades, 2016 | SDS-PE | **extraído (1111 linhas)**. Tabela 1.2 |
| Condepe/Fidem e SDS-PE, Anuário da criminalidade 2018 | http://www.sds.pe.gov.br/images/media/Anuario_da_criminalidade/Anu%C3%A1rio%20da%20Criminalidade%202018.pdf | roubo por tipo, 185 cidades, 2017 e 2018 | SDS-PE | **extraído (2222 linhas)**. Tabelas 1.2 e 1.3 |
| Condepe/Fidem e SDS-PE, Anuário da criminalidade 2020 | http://www.sds.pe.gov.br/images/media/Anuario_da_criminalidade/Anu%C3%A1rio%20da%20Criminalidade%202020.pdf | roubo por tipo, 185 cidades, 2019 | SDS-PE | **extraído (926 linhas)**. Tabela 1.2 |
| Condepe/Fidem e SDS-PE, Anuário da criminalidade 2021 | http://www.sds.pe.gov.br/images/media/Anuario_da_criminalidade/Anu%C3%A1rio%20da%20Criminalidade%202021.pdf | roubo por tipo, 185 cidades, 2020 e 2021 | SDS-PE | **extraído (1852 linhas)**. Tabelas 1.2 e 1.3 |
| Batista, Distribuição espacial de homicídios em Olinda (Fiocruz, 2008) | https://www.cpqam.fiocruz.br/bibpdf/2008batista-da.pdf | homicídio (saúde), 12 dos 32 bairros de Olinda, 2004 e 2005 | SIM | retirado do CSV: o total seria calculado, não impresso, e Ferreira já cobre Olinda em 2004 e 2005. p. 47: o texto dá a média anual de 12 bairros; o total do biênio é a média vezes 2. O mapa dos outros 20 é por faixa. O estudo diz que os 6 maiores somam 71,04% dos casos, mas pela soma dele (cerca de 325 por ano) seriam 52%: a porcentagem não fecha, as contagens sim |
| Pereira, Violência doméstica e território no Recife (IFPE, 2022) | https://repositorio.ifpe.edu.br/handle/123456789/825 | violência doméstica, 5 áreas policiais (AIS) do Recife, 2019 e 2020 | SDS-PE, INFOPOL | **extraído (10 linhas)**. Tabela 1, p. 33. A SDS só entregou por AIS, não por bairro |
| Prefeitura do Recife, Nota técnica 25/2022 sobre o Compaz (LAI 2023007040079010281) | https://dados.recife.pe.gov.br/dataset/pedidos-de-informacao | mortes violentas por área do Compaz e feminicídio por bairro, Recife | SDS-PE | Não: mortes só em taxa. O feminicídio de 2019 (22 casos, 19 bairros) não bate com os 8 do Ministério da Justiça nem com as 28 mulheres mortas do anuário |
| Lima e Ximenes, Violência e morte no espaço urbano do Recife, 1991 (CSP, 1998) | https://cadernos.ensp.fiocruz.br/ojs/index.php/csp/article/view/1053 | homicídio e causas externas por bairro do Recife, 1991 | SIM | Não: bairro só em mapa por faixa. Total da cidade: 606 homicídios |
| Homicídios por arma de fogo e raça no Recife (SciELO Preprints 10009) | https://preprints.scielo.org/index.php/scielo/preprint/view/10009 | homicídio por arma de fogo, grupos de setores, 2012 a 2021 | SIM | Não: conta por aglomerado de setores que cruza bairros |
| Cruz, Menezes e Ratton, Criminalidade violenta no Recife (ANPEC, 2013) | https://www.anpec.org.br/encontro/2013/files_I/i10-0e45b6925e8fdf7b923e3b7dfbc2efa4.docx | homicídio, 94 bairros do Recife | SDS-PE | Não: só regressão e mapa |
| Hotspots do crime em um bairro do Recife (SBPO, 2014) | http://ws2.din.uem.br/~ademir/sbpo/sbpo2014/pdf/arq0207.pdf | Boa Viagem por setor | SDS-PE | Não: só classes de segurança |
| Lima, A trajetória dos homicídios em Pernambuco (Fiocruz, 2003) | https://www.cpqam.fiocruz.br/bibpdf/2003lima-mlc.pdf | homicídio, PE, 1980 a 1998 | SIM | Não: taxas por região; SIM por cidade desde 1996 já está em W/data |
| Gomes, Situação de saúde e violência contra as mulheres no Recife (Fiocruz, 2008) | https://www.cpqam.fiocruz.br/bibpdf/2008gomes-appf.pdf | violência doméstica, 13 bairros | questionário | Não: entrevista |
| Oliveira (V. S.), do cárcere à periferia, Ibura (2024) | https://opara.nyc3.cdn.digitaloceanspaces.com/ponte/uploads/2024/06/19010739/DISSERTACAO-Victor-Santos-Oliveira.pdf | mortes violentas, PE | SDS-PE | Não: totais do estado. Conta que a SDS negou o bairro das mortes por policiais (termo 04/2019) |
| Cabo de Santo Agostinho, Plano municipal de segurança | https://www.cabo.pe.gov.br/static/pagina/defesasocial/plano_municipal_seguranca_publica_e_defesa_social.pdf | mortes violentas e roubo, Cabo | SDS-PE | Não: sem número por bairro |
| Condepe/Fidem, Boletins trimestrais de 2007 e 2010 | http://www.sds.pe.gov.br/images/media/arquivos/Boletim_Trimestral_da_Conjuntura_Criminal/2010/Boletim%20Trimestral%204%C2%BA%20trimestre%202010.pdf | mortes violentas por município | SDS-PE | Não: já em W/data |
| Outros artigos sem número por bairro | https://periodicos.fundaj.gov.br/CAD/article/view/2167 | CESV 2167, RBSP 956 e 1946, UFMT 9477, REGET 11074, Hygeia 57513, CSP 4514 e 5218, C&SC 2009, RBERU 942, RLAGG 16234, Cajuína 3669, GeoUERJ 73812, Observatório da Geografia 2015, Infogeo SDS | várias | Não: nível de cidade ou estado em anos já cobertos, taxa ou mapa |
| Outros TCCs da UFRPE | https://arandu.ufrpe.br/ | 1267, 3933, 3995, 5245, 6972, 8805 | SDS-PE | Não: nível de cidade ou estado; feminicídio por nome de vítima não entra |
| SDS-PE, Veículos: evolução anual por região, 2014 a 2025 | https://www.sds.pe.gov.br/images/ESTAT%C3%8DSTICAS/GACE/VE%C3%8DCULOS_ANUAL.pdf | furto e roubo de veículo, Recife inteiro | SDS-PE | **extraído (16 linhas)**. Entraram furto de 2014 a 2025 e roubo de 2022 a 2025. O roubo de 2014 a 2021 já vinha do anuário e quase bate (2.272 e 2.272 em 2014; maior diferença, 64 em 2021) |
| SDS-PE, Roubo a ônibus: evolução anual por região, 2014 a 2025 | https://www.sds.pe.gov.br/images/ESTAT%C3%8DSTICAS/GACE/ROUBO_A_%C3%94NIBUS_-_EVOLU%C3%87%C3%83O_ANUAL.pdf | roubo a ônibus, Recife inteiro | SDS-PE | **extraído (5 linhas)**. Entraram 2014 e 2022 a 2025; o resto já vinha do anuário e bate com diferença de até 6 |
| SDS-PE, Microdados de CVP, jan. 2014 a nov. 2026 | https://www.sds.pe.gov.br/estatisticas/indicadores-criminais/crimes-contra-o-patrimonio | crime violento contra o patrimônio por cidade e dia | SDS-PE | não: planilha aberta com região, cidade, data e total, sem bairro. O total por cidade de 2014 a 2018 já vem dos anuários; pode servir para trocar os 5 anos por dado oficial mais novo |
| Souza (C. A. D.), A configuração do espaço como ocorrência da violência e do medo: Iputinga (UFPE, 2011) | https://repositorio.ufpe.br/handle/123456789/6943 | roubo e CVLI do bairro Iputinga, Recife, ano a ano, 2005 a 2010 | SDS-PE, INFOPOL | **extraído (7 linhas)**. Figuras 10 e 11, com número escrito em cada ano. O roubo soma 3.841, igual ao texto. Do CVLI só entrou 2010: os anos de 2005 a 2009 são idênticos aos da dissertação de Ferreira e foram tirados |
| Violência e medo no Ibura de Cima/COHAB (UFPE) | https://repositorio.ufpe.br/handle/123456789/10615 | homicídio de 5 bairros do Recife, 2000 a 2011 (Ibura, COHAB, Santo Amaro, Nova Descoberta, Boa Viagem) | SIM, Prefeitura do Recife | não: o gráfico 3 (p. 54) não tem número escrito |
| Análise de relação entre variáveis de ocorrências de crimes da cidade do Recife (REPA, 2018) | http://revistas.poli.br/index.php/repa/article/view/943 | CVLI, CVP, furto e veículo no Recife por AIS | SDS-PE | não: só porcentagens. Serve para saber que bairros há em cada AIS |
| Futebol e criminalidade no Recife (RBERU) | https://revistaaber.org.br/rberu/article/view/942 | crimes no Recife em dia de jogo | SDS-PE | não: só médias por hora e regressão |
| Uso da abordagem DRSA para áreas favoráveis a roubos no Recife (SBPO, 2013) e hotspots em Boa Viagem (SBPO, 2014) | http://ws2.din.uem.br/~ademir/sbpo/sbpo2013/pdf/arq0227.pdf | roubo por bairro do Recife, 2012 | SDS-PE | não: cita a posição dos bairros, sem os números |
| Boletins de violência da Vigilância em Saúde do Recife, 2019 e 2023 | https://cievsrecife.wordpress.com/wp-content/uploads/2023/12/boletim-violencia-geral-1.pdf | notificações de violência no Recife | SINAN | não: sem bairro no texto, e notificação de atendimento |
| Configurações de homicídios em Recife: um estudo de caso (Ratton e outros) | https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/analise-e-pesquisa/download/estudos/sjcvolume6/configuracao_homicidios_recife_estudo_caso.pdf | inquéritos de homicídio em 5 bairros | Polícia Civil | não: só inquéritos esclarecidos |
| Ferreira (M. B. A.), Criminalidade urbana violenta: análise sócio-espacial dos CVLI na Região Metropolitana do Recife (UFPE, 2011) | https://repositorio.ufpe.br/handle/123456789/3317 | CVLI por bairro, ano a ano, 2004 a 2009: 94 bairros do Recife e bairros de mais 12 cidades da região metropolitana | SDS-PE, INFOPOL | **extraído (1182 linhas)**. Anexos 1 a 3, p. 167 a 183 (terceiro arquivo do trabalho; o site da UFPE caiu e o texto veio do Wayback). O anexo 1 soma 13.570, igual ao total; o anexo 2 soma 5.932 de 5.969. Nenhuma cidade fora do Recife passa do CVLI da base. O anexo 1 não diz a cidade: ela veio do anexo 3, e 40 nomes sem cidade certa (905 casos) ficaram fora. Alguns nomes repetidos em duas cidades podem estar somados |
| Custódio, Homicídios intencionais de mulheres no Recife (UFPE, 2009) | https://repositorio.ufpe.br/handle/123456789/9921 | mortes violentas de mulheres, Recife inteiro, 2003 a 2007 | SDS-PE, INFOPOL | **extraído (5 linhas)**. Quadro 2, p. 56. Os anos somam 335 e o total impresso é 349, por isso entrou como parcial. Sem bairro |
| Rêgo, Política pública e redução da criminalidade urbana: o Compaz em bairros do Recife (UFPE) | https://repositorio.ufpe.br/handle/123456789/39824 | CVLI por bairro do Recife, 2014 a 2017 | SDS-PE | não: só taxas e efeitos de modelo |
| Morfologias urbanas do medo: bairros nobres do Recife (UFPE, 2009) | https://repositorio.ufpe.br/handle/123456789/6589 | muros e segurança privada | - | não: sem contagem de crime |
| UFPE, abertos sem contagem de crime por bairro: handles 12546 (bares e igrejas), 50282 (Várzea), 52666 (localização de viaturas), 57739 (violência contra a mulher), 67298 (Pacto pela Vida) | https://repositorio.ufpe.br/ | várias | SDS-PE | não: regressão, taxa, mapa ou só o total do estado |
| Gomes (A. P. P. F.), Como morre uma mulher? Configurações da violência letal contra mulheres em Pernambuco (UFPE, 2014) | https://repositorio.ufpe.br/handle/123456789/13977 | CVLI de 29 bairros do Recife, 2004 a 2012 somados | SDS-PE, INFOPOL | **extraído (29 linhas)**. Notas 23 e 24, p. 86. Os 15 maiores somam 4.053, igual ao texto. NÃO SOMAR com Ferreira, que já tem 2004 a 2009; todo bairro aqui é igual ou maior que lá, como devia. Centro (1) e Bairro do Recife (2) ficaram fora: o nome não bate com o anexo de Ferreira. As duas listas miúdas somam 70, e o texto diz 80 |
| Trevisan, Estudo da criminalidade violenta na cidade do Recife (UFPE, 2013) | https://repositorio.ufpe.br/handle/123456789/11144 | homicídio no Recife, 2010, por bairro | SDS-PE | não: por bairro só em mapa de taxa |
| Patrício, Configurações de homicídios praticados e sofridos por jovens no Recife em 2009 (UFPE, 2012) | https://repositorio.ufpe.br/handle/123456789/11313 | homicídio no Recife, 2009, 10 bairros em porcentagem | SDS-PE | não: só porcentagem de vítimas homens, e 2009 já vem de Ferreira |
| Andrade (R. M. L.), Configurações de homicídios dolosos em Pernambuco (UFPE, 2015) | https://repositorio.ufpe.br/handle/123456789/26278 | homicídio por bairro do Recife em mapa perceptual | SDS-PE | não: sem número; traz a lista de bairros de cada AIS (p. 212), útil para ler o estudo do IFPE |
| Souza (C. A. D.), A violência criminosa na cidade do Recife entre 1980 e 2018 (UFPE, 2022) | https://repositorio.ufpe.br/handle/123456789/51300 | tiroteios e mortes a tiros em 10 bairros do Recife, 2018, 2019 e 2020 | Instituto Fogo Cruzado | **extraído (60 linhas)**. Quadro 9, p. 136; toda linha fecha com o total. Os 5 bairros com zero ficaram fora. O autor diz que não conseguiu os dados oficiais do Estado. O PDF do Wayback veio cortado e o texto foi recuperado dele; as figuras não |
| Capital social e mortalidade juvenil (UFPE) | https://repositorio.ufpe.br/handle/123456789/6635 | questionário com jovens | - | não: amostra |
| Implantação da gestão para resultados na segurança pública: Território Agreste 1 (UFPE) | https://repositorio.ufpe.br/handle/123456789/7603 | CVLI em Caruaru, Santa Cruz do Capibaribe e Toritama | SDS-PE | não: taxas por cidade, sem bairro |

### Repetidos com W/data/PE

- Comparação por crime, cidade e ano contra crimes-por-cidade.csv, crimes-violentos-por-cidade.csv e latrocinios-por-cidade.csv: **nenhuma linha repetida**.
- O que repetiria já não tinha entrado: "Crimes violentos contra o patrimônio" de 2019 a 2021 (555 valores) está na base. Os números quase batem: por volta de 130 cidades por ano diferem, em geral por 1% a 3% (Abreu e Lima 2019: 869 no anuário, 871 na base), porque a SDS revisou a série depois. Vale a base.
- Mortes violentas (CVLI) da base e o anuário diferem em 16 a 20 cidades por ano, quase sempre por 1 ou 2 casos. A exceção é a Ilha de Itamaracá, que falta na base: entrou aqui, 12 anos.
- Recife por bairro: Ferreira (2004 a 2009, ano a ano) e Gomes (2004 a 2012, período somado) usam o mesmo banco. Não somar os dois.
- Homicídio doloso, latrocínio e lesão com morte de 2007 e 2011 a 2014 são as partes da CVLI que a base já tem somada. Não somar os dois.

### Bloqueados ou fora do ar

- UNICAP (tede2.unicap.br) e repository.ufrpe.br: não abrem.
- arca.fiocruz.br: erro 502.
- repositorio.ufpe.br caiu durante a busca. Pelo Wayback abriram 16 trabalhos. Não abriram: 53832 (feminicídio de mulheres negras por bairro de Jaboatão, o mais promissor), 28125 (Santo Amaro), 40783 (Casa Forte), 47767, 62666 e 62350.
- repositorio.upe.br: sem resposta. repositorio.univasf.edu.br abre, mas não tem trabalho sobre crime.

### Dúvidas para decidir

- O painel público da SDS-PE (Power BI) traz no modelo de dados colunas de bairro, rua e coordenada de roubo, furto, veículos, violência doméstica e mortes, mas nenhuma tela mostra isso. Não consultei: a SDS não exibe esses campos e já classificou parte deles como reservada. O site Crime Brasil diz ter 848 mil registros da SDS-PE com bairro, de 2020 a 2026.

### Autores ou órgãos cujo banco valeria pedir

- SDS-PE (GACE), por LAI: a secretaria já entregou roubo e CVLI por bairro, ano a ano, para dissertações (relatório 011/2011/GACE). Pedir roubo, furto e mortes por bairro do Recife, Jaboatão, Olinda, Caruaru e Petrolina.

### Buscas feitas

- Oasisbr, Google e Google Acadêmico com Recife, Olinda, Jaboatão, Caruaru, Petrolina, Garanhuns, Cabo, Paulista e Camaragibe. No total, 40 consultas pagas nos dois estados; nada novo nas últimas.

## PI

| estudo | link | crime, cidade, nível, anos | fonte do dado | extraído ou por que não |
|---|---|---|---|---|
| Macêdo e Aquino, homicídios em Teresina de 2017 a 2019 (UESPI, 2021) | https://periodicos.ufpi.br/index.php/revistaequador/article/view/7684 | Homicídio doloso, Teresina, 10 bairros e 4 zonas, 2017 a 2019 num total só | SSP-PI | 14 linhas (não somar bairro com zona) |
| NUCEAC, relatório de Floriano (2019) | https://www.mppi.mp.br/internet/wp-content/uploads//2019/04/4.%20relatrio%20de%20anlise%20criminal%20estratgica%20floriano.pdf | Roubo por mês, cidade, 2014 a 2018; CVLI de 2018 por bairro; roubo e roubo de veículo por bairro só em faixa | SSP-PI | 67 linhas; CVLI por bairro soma 12, os 80% urbanos dos 15 casos do texto |
| NUCEAC, relatório de União (2018) | https://bancodeprojetos.cnmp.mp.br/resources/rest/projeto/anexo/17763 | Roubo por mês, cidade, jan/2017 a out/2018; roubo de veículo, tráfico e CVLI por bairro (total do período) | SSP-PI | 35 linhas; roubo soma 358, igual ao texto. Roubo por bairro está em faixas: fora |
| NUCEAC, indicadores de Altos (2019) | https://bancodeprojetos.cnmp.mp.br/resources/rest/projeto/anexo/17754 | Roubo por mês, cidade, nov/2017 a jan/2019 | SSP-PI | 15 linhas |
| NUCEAC, indicadores de Uruçuí (2019) | https://www.mppi.mp.br/internet/wp-content/uploads//2019/04/relatrio%20preliminar%20uruui%20caocrim.pdf | Crimes patrimoniais por mês, cidade, mar/2016 a dez/2018; bairro só em faixa | SSP-PI | 34 linhas; o relatório não imprime o total para conferir |
| NUCEAC, relatório de Esperantina (2019) | https://bancodeprojetos.cnmp.mp.br/resources/rest/projeto/anexo/17744 | Roubo por mês, cidade, jan/2017 a mai/2019 | SSP-PI | 29 linhas, soma 472, igual ao texto |
| NUCEAC, relatório de Barras (2019) | https://bancodeprojetos.cnmp.mp.br/resources/rest/projeto/anexo/17741 | Roubo por mês, cidade, jul/2016 a mai/2019 | SSP-PI | 35 linhas, soma 474, igual ao texto |
| NUCEAC, relatório de Campo Maior (2019) | https://www.mppi.mp.br/internet/wp-content/uploads//2019/06/4.%20relatorio%20de%20analise%20criminal%20estrategica%20campo%20maior.pdf | Roubo por mês, cidade, jan/2015 a mai/2019 | SSP-PI | 53 linhas, soma 1.019, igual ao texto |
| NUCEAC, criminalidade violenta no interior (2018) | https://bancodeprojetos.cnmp.mp.br/resources/rest/projeto/anexo/17745 | Mortes violentas no interior, 2014 a 2017 | SSP-PI | não: só o total do interior, sem cidade |
| MPPI, resultados do projeto No Alvo (2020) | https://bancodeprojetos.cnmp.mp.br/resources/rest/projeto/anexo/17738 | CVLI de Altos e União, 2017 a 2019 | SSP-PI | não: o SINESP já cobre; roubo só em porcentagem |
| Mortes violentas intencionais no Piauí em 2024 (Revista REGEO, 2025; é o mesmo trabalho do ENUCOMPI 35667) | https://revistageo.com.br/revgeo/es/article/download/1819/1322/5531 | MVI, 10 bairros de Teresina e 10 cidades, 2024 | SSP-PI | **não: número inflado.** O autor juntou vítimas e autores e contou linhas repetidas: Teresina 351 (SINESP 245), São Raimundo Nonato 33 (SINESP 9), 24 mortes por asfixia em Santo Antônio, 829 homicídios no estado para 681 vítimas |
| Silva, facções e criminalidade na zona sul de Teresina (UESPI, 2025) | https://sistemas2.uespi.br/bitstream/tede/3145/2/%20Monografia%20Completa.pdf | Roubo e tráfico em 35 bairros da zona sul, 2015 e 2024 | SSP-PI | não: gráficos de barra sem rótulo e mapa por faixa. **Melhor banco a pedir no PI** |
| SSP-PI, indicadores de 2025 | https://www.pi.gov.br/wp-content/uploads/2026/01/RELATORIO-ANUAL-2025-DADOS-SEGURANCA_.pdf | estado, Teresina e Parnaíba, 2022 a 2025 | SSP-PI | não: homicídio já temos; roubo só do estado |
| Pinto, Neves e Figueiredo, Ecologia do crime (UERJ, 2024) | https://www.e-publicacoes.uerj.br/rfduerj/article/view/68161 | Homicídios na região Lagoas do Norte, Teresina, 2013 a jul/2015 | SSP-PI | 3 linhas (região de 13 bairros, sem separar) |
| Reis Filho, Cardoso e Sousa, Análise espacial do feminicídio no PI e da violência contra a mulher em Teresina (UFPI, 2019) | https://brazilianjournals.com.br/assets/ebooks/bd7a75219981f7499551f377d09d5cc3.pdf | Violência doméstica por bairro, Teresina, 2015 | iPenha, base de inquéritos do MP-PI (257 casos; não é o total da polícia) | 22 linhas, só bairros com número impresso (p. 62, Figura 14, e texto). O texto diz 41 em Santo Antônio, mas a planilha e a soma da zona dão 14. Os outros 42 bairros estão em gráfico sem rótulo: ver nota 1 |
| Oliveira, ocorrências do sistema Mobile em Floriano (IFPI, 2024) | https://bia.ifpi.edu.br/bitstreams/dd5f662c-c242-4522-8e84-dde9ae4e6755/download | Tráfico e crimes sexuais por ano, cidade, 2019 a 2023 | PM-PI | 10 linhas; crimes contra o patrimônio só em porcentagem |
| Araújo, Organizações criminosas (UESPI) | https://sistemas2.uespi.br/bitstream/tede/2399/2/Monografia%20Completa.pdf | texto jurídico | - | não: sem número local |
| Santos, Timon na década de 1980 (UFPI) | https://repositorio.ufpi.br/bitstreams/a9e981ec-6c31-4025-82a0-10ee42a038c8/download | ocorrências em Timon (MA) | jornais | não: é do Maranhão e conta notícia |
| Leal, Proteção e punição (UFPI) | https://repositorio.ufpi.br/bitstreams/fbe0a8d0-490d-4e64-8cdd-52dde17888af/download | medida socioeducativa | - | não: sem contagem de crime |
| Nunes, Vidas decretadas à morte, Piauí (UFC, 2026) | https://repositorio.ufc.br/handle/riufc/86683 | mortes de mulheres, PI | notícias e entrevistas | não: sem contagem |
| Chaves, prevenção da violência em Teresina (UnB, 2023) | https://www.repositorio.unb.br/bitstream/10482/48579/1/PauloVictorLeoncioChaves_DISSERT.pdf | taxa do estado | SIM | não: só taxa e percepção |
| FBSP, Vila Bairro Segurança (2020) | https://forumseguranca.org.br/wp-content/uploads/2022/05/vila-bairro-seguranca-completo-v4.pdf | homicídios nas Lagoas do Norte, 2013 a 2016 | SSP-PI | não: só mapa de áreas críticas (p. 26) |
| Ribeiro, O caso do aplicativo Salve Maria em Teresina (UnB, 2022) | https://repositorio.unb.br/handle/10482/45381 | acionamentos do botão do pânico e de denúncia; quatro bairros citados | SSP-PI | não: acionamento de aplicativo não é crime registrado; o resto está em mapa |

### Bloqueados ou fora do ar
- ENUCOMPI 35667 (sol.sbc.org.br): sem resposta; o mesmo trabalho foi lido na REGEO.
- https://dialnet.unirioja.es/descarga/articulo/8802110.pdf (homicídios em Teresina, 2010): sem resposta.
- https://repositorio.unesp.br/bitstream/11449/132223/1/000853907.pdf: página sem PDF.
- repositorio.ufpi.br/xmlui (dissertações 1312 e 3382): 404 depois da troca de sistema.

### Mapas de pontos que valeria georreferenciar
- NUCEAC, Floriano, Barras, Campo Maior e Esperantina: mapas Kernel de roubo, furto, veículos e tráfico de 2018 (mancha, não ponto).

### Autores ou órgãos cujo banco valeria pedir
- NUCEAC/SSP-PI: boletins de roubo por bairro das cidades do projeto No Alvo.
- Nicholas Nunes da Silva (UESPI): planilha de roubo e tráfico por bairro da zona sul de Teresina, 2015 e 2024.

### Nota 1: barras sem rótulo que fecham com a soma (não entraram no CSV)
Reis Filho e outros (2019), Gráficos 8 a 11, violência doméstica em 2015. As barras estão sobre linhas de número inteiro e a soma de cada zona bate com o texto (Sudeste 41, Leste 51, Centro 41, Norte 83). Se quem coordena aceitar a leitura:
- Sudeste: Beira Rio 1, Colorado 1, Parque Ideal 1, Redonda 1, São Sebastião 3.
- Leste: Fátima 2, Morada do Sol 3, Piçarreira 2, Samapi 3, Santa Isabel 1, Santa Lia 3, São Cristóvão 1, São João 2, Socopo 3, Uruguai 1, Vale do Gavião 2, Verde Lar 1, Zoobotânico 1.
- Centro: Centro 3, Cristo Rei 3, Macaúba 1, Mafuá 1, Matinha 2, Monte Castelo 3, Morro da Esperança 4, Nossa Senhora das Graças 1, Pirajá 3, Redenção 3, São Pedro 1, Vila Operária 1.
- Norte: Aeroporto 4, Água Mineral 9, Alvorada 8, Aroeiras 1, Buenos Aires 2, Mafrense 4, Memorare 7, Mocambinho 12, Nova Brasília 5, Primavera 4, São Francisco 1, São Joaquim 6.

### Buscas feitas
Oasisbr (14 consultas), OpenAlex, Crossref e Google (36 consultas pagas) com Teresina, Parnaíba, Picos, Floriano e Piripiri; anexos 17700 a 17775 do Banco de Projetos do CNMP (projeto No Alvo); biblioteca de mídia do MP-PI.

## RN

CSV: 2270 linhas.

| estudo | link | crime, cidade, nível, anos | fonte do dado | extraído (n linhas) ou por que não |
|---|---|---|---|---|
| Ribeiro, Análise espaço-temporal da frequência de homicídios nos bairros de Natal (UFRN, 2023) | https://repositorio.ufrn.br/handle/123456789/57197 | mortes violentas, Natal, 37 bairros, 2011 a 2021 | OBVIO | **extraído (407 linhas)**. Tabela 4, p. 65; todas as somas anuais batem |
| Hermes Junior, Macrocausas da criminalidade e da violência (UFERSA, 2019) | https://repositorio.ufersa.edu.br/handle/prefix/4472 | mortes violentas, Mossoró e Parnamirim (20 bairros), 164 cidades, 2011 a 2018 | OBVIO | **extraído (976 linhas)**. Tabelas 27 e 29 e apêndice; cidades só 2011 a 2014. Os 20 bairros de Natal ficaram de fora porque Ribeiro tem todos |
| Hermes e Brandão, O mapa da violência letal intencional do RN (Observatório Potiguar, 2016) | https://ufersa.edu.br/wp-content/uploads/2016/12/Observat%C3%B3rio-Potiguar-2016.pdf | mortes violentas, 15 bairros de 8 cidades, 2012 a 2015 | OBVIO | **extraído (480 linhas)**. p. 62 a 67. Natal, Mossoró e Parnamirim já vêm de Ribeiro e Hermes 2019 |
| Silva, A confluência dos olhares: Nossa Senhora da Apresentação (UFRN, 2012) | https://repositorio.ufrn.br/handle/123456789/16435 | homicídio, 10 bairros de Natal, 2004 a 2009 | SEJUC-RN | **extraído (60 linhas)**. p. 130. Lagoa Azul em 2006 aparece com 1 caso, provável falha de notificação apontada por Melo (2011) |
| Moura, Territórios de violência na trama urbana de Natal (UFRN, 2020) | https://repositorio.ufrn.br/handle/123456789/31941 | roubo e furto de veículo (p. 111) e homicídio (p. 105), 36 bairros de Natal, 2012 e 2018 | COINE/SESED-RN | **extraído (72 linhas)**. Só veículo. Homicídio por bairro (451 em 2012, 471 em 2018) ficou de fora: são as mesmas mortes violentas de Ribeiro, que tem todos os anos. Os anos do meio só saem em mapa por faixa |
| Oliveira, Análise descritiva dos furtos e roubos de veículos em Natal (UFRN, 2022) | https://repositorio.ufrn.br/handle/123456789/48860 | roubo de veículo e furto de veículo, 40 bairros de Natal, 2011 a 2021 somados | OBVIO | **extraído (78 linhas)**. Tabelas 3 a 5, p. 33 a 35 |
| Hermes (S.), Distribuição espacial e perfil dos roubos e furtos de veículos em Natal (UFRN, 2022) | https://repositorio.ufrn.br/handle/123456789/49276 | roubo e furto de veículo juntos, 37 bairros de Natal, 2012 a 2021 somados | OBVIO | não: Tabela 14, p. 96, soma 30.273 e bate bairro a bairro com furto + roubo de Oliveira (diferença de até 5%, salvo bairro pequeno). É o mesmo banco, e Oliveira separa furto de roubo. Serviu de conferência |
| Medeiros, Roubos e furtos de veículos na Região Metropolitana de Natal (UFRN, 2024) | https://repositorio.ufrn.br/handle/123456789/59488 | roubo e furto de veículo, 15 cidades, 2012 a 2020 | OBVIO | **extraído (175 linhas)**. Tabelas 2, 3, 8 e 9. Bairros só em mapa por faixa |
| Cacho, A violência sexual contra crianças e adolescentes na cidade do Natal (UFRN, 2006) | https://bdae.org.br/bitstream/123456789/1509/1/tese.pdf | crimes sexuais contra crianças, Natal, jul/2001 a set/2004 | Polícia Civil, DCA | **extraído (4 linhas)**. Quadro 1, p. 104, só total da cidade |
| SESED-RN, Relatório CVLI de mulheres no RN, 2012 a 2016 (COINE, 2017) | http://adcon.rn.gov.br/ACERVO/CVLI/DOC/DOC000000000160607.PDF | mortes violentas de mulheres, Natal, 9 bairros, 2012 a 2016 somados | COINE/SESED-RN | **extraído (9 linhas)**. Figura 12, p. 16. Centro (Macaíba) ficou fora |
| SESED-RN, Relatório CVLI de crianças e adolescentes, 2012 a 2016 (COINE, 2017) | http://adcon.rn.gov.br/ACERVO/CVLI/DOC/DOC000000000160606.PDF | mortes violentas de vítimas de 12 a 17 anos, Natal, 9 bairros, 2012 a 2016 somados | COINE/SESED-RN | **extraído (9 linhas)**. Figura 15, p. 17. Santo Antônio (28) ficou fora: é bairro de Mossoró, embora a figura diga Natal |
| Silva (M. A. M.), Incidência de roubo e furto de automóveis em Natal (UFRN, 2024) | https://repositorio.ufrn.br/handle/123456789/59372 | roubo e furto só de automóveis, 37 bairros de Natal, soma do período | OBVIO | Não: é parte dos veículos já extraídos de Oliveira e Hermes, mesmo banco e período. As somas (15.314 roubos, 3.973 furtos) batem, se um dia quiserem só automóveis |
| Freitas, Violência no município de Natal em 2019 e 2020 (UFRN, 2021) | https://repositorio.ufrn.br/handle/123456789/45263 | mortes violentas, 36 bairros de Natal, 2019 e 2020 | OBVIO | Não: mesma fonte e anos de Ribeiro (285 e 295 contra 284 e 296) |
| Costa e outros, Mapeamento das taxas de homicídios 2013-2014 em Natal (IJSSTH) | https://dialnet.unirioja.es/descarga/articulo/6671433.pdf | homicídio, bairros de Natal, 2013 e 2014 | OBVIO | Não: versão antiga e incompleta do mesmo banco de Ribeiro |
| Almeida, Violência urbana: territorialização em Mossoró (Holos, 2021) | https://www2.ifrn.edu.br/ojs/index.php/HOLOS/article/view/10105 | mortes violentas, 10 bairros de Mossoró, 2015 a 2019 somados | OBVIO | Não: 2015 a 2018 já temos ano a ano para 20 bairros. O texto dá 2019 só para Belo Horizonte (22) e Santo Antônio (16) |
| Silva, Grigio e Pimenta, Espacialização da criminalidade urbana de Mossoró (Holos, 2016) | https://www2.ifrn.edu.br/ojs/index.php/HOLOS/article/view/4187 | criminalidade por bairro de Mossoró | Polícia Civil-RN | Não: só mapa por faixa e gráfico sem rótulo |
| Araújo Filho, A criminalidade na zona urbana de Mossoró (APM-RN) | https://bibliotecadigital.mj.gov.br/handle/1/4444 | homicídio, Mossoró | PM-RN | Não: sem contagem por bairro |
| Borges, Turismo e percepção do medo em Natal (UFRN, 2021) | https://repositorio.ufrn.br/handle/123456789/44661 | ocorrências na delegacia do turista por bairro de Natal, 10 anos | Polícia Civil-RN, DEATUR | Não: mistura todo tipo de ocorrência de uma só delegacia (Ponta Negra 1.570 de 4.184) |
| Alexandre Filho, A dimensão espacial da criminalidade em Natal (UFRN, 2025) | https://repositorio.ufrn.br/items/bf99de3f-6903-4268-8d9a-2a0036e3fa4b | roubo (885 pontos) e mortes violentas por setor censitário de Natal | PM-RN e SESED-RN | Não: só mapa, sem tabela por bairro |
| Melo, Nossa Senhora e suas mortes (UFRN, 2011) | https://repositorio.ufrn.br/handle/123456789/13660 | homicídio, 10 bairros de Natal, 2004 a 2009 | SEJUC-RN | Não: a mesma tabela de Silva (2012), com os mesmos números |
| Freitas (A. C.), TerraView: aplicação com homicídios de Natal (UFRN) | https://repositorio.ufrn.br/handle/123456789/34322 | homicídio por bairro de Natal | - | não: só mapa por faixa, sem tabela (p. 52) |
| Hermes e Brandão, Condutas violentas letais intencionais no RN 2011-2018 (Geplat, 2019) | https://geplat.com/rtep/index.php/tourism/article/view/704 | mortes violentas, RN, 2011 a 2018 | OBVIO | Não: resumo de Hermes (2019) |
| SESED-RN, ofício com 71 municípios em 2020 e 2021 | http://www.adcon.rn.gov.br/ACERVO/SESED_RN/DOC/DOC000000000250596.PDF | mortes violentas, cidades, 2020 e 2021 | COINE/SESED-RN | Não: totais por cidade em anos que W/data já cobre |
| SESED-RN, relatórios de CVLI de 2016, 2018 e 2021 | http://adcon.rn.gov.br/ACERVO/CVLI/DOC/DOC000000000132419.PDF | mortes violentas por município e por área policial (AISP) de Natal, 2015 e 2016 | COINE/SESED-RN | Não: AISP junta bairros e Ribeiro já tem bairro a bairro |
| Brito, Aplicação da Lei Maria da Penha em Caicó (UFRN, 2019) | https://repositorio.ufrn.br/server/api/core/bitstreams/cdfe4f95-4af7-4034-8441-a5a7b1fc660a/content | violência doméstica por bairro de Caicó | processos judiciais | Não: amostra de processos, por casa das partes |
| Costa, Violência contra a mulher por parceiro íntimo em Natal (UFRN, 2021) | https://repositorio.ufrn.br/server/api/core/bitstreams/16f696b4-8611-4136-a6fd-75f2f8067f95/content | violência doméstica, Natal | pesquisa domiciliar | Não: questionário |
| Marcelino e Dimenstein, Casos atendidos na delegacia da mulher (Interações) | https://www.redalyc.org/pdf/354/35402207.pdf | violência contra a mulher, Natal | DEAM | Não: amostra de boletins |
| Freire e outros, Organizações criminosas em Mossoró (RIBSP, 2024) | https://revista.ibsp.org.br/index.php/RIBSP/article/view/229 | mortes violentas, Mossoró | SESED-RN | Não: sem tabela por bairro |
| Outros abertos sem número por bairro nem série que falte (UFRN) | https://repositorio.ufrn.br/ | handles 12285, 13857, 14945, 16432, 23603, 32689, 33277, 34607, 36161, 36249, 36431, 36492, 39251, 41667, 45848, 46229, 46610, 46615, 47025, 48882, 51377, 51649, 51751, 53393, 54133, 56948, 58080, 60720, 67610 e as teses 74d03a66, 93713895, 9b21a76b, b02d4f5b, e7e71d7c, f4e52fcc, fc5b4cdc | várias | Não: entrevista, taxa, mapa por faixa, total do estado ou ano que W/data já tem |
| Outros abertos sem número por bairro (UFERSA, UERN, IFPB, revistas) | https://repositorio.ufersa.edu.br/ | UFERSA 6868, 9022 e 10890; UERN 661; IFPB 851; GEOTemas 830; Pensar Geografia 2899; MSEU 242271 e 243359; RBSP 388 e 1756; REASE 2555; Urbe 32724 | várias | Não: texto, percepção de moradores, taxa ou total de cidade já coberto |
| SESED-RN, outros relatórios do portal ADCON (agosto e dezembro de 2016, janeiro de 2017, abril de 2021, agosto de 2021) | http://adcon.rn.gov.br/ACERVO/CVLI/DOC/DOC000000000140579.PDF | mortes violentas por zona e por AISP de Natal; tabela de ocorrências do estado | COINE/SESED-RN | não: sem bairro; a tabela de agosto de 2021 só tem o total do estado |
| Violência doméstica física contra a mulher em Natal (UFRN, Economia) | https://repositorio.ufrn.br/bitstreams/16f696b4-8611-4136-a6fd-75f2f8067f95/download | pesquisa com entrevistas | - | não: amostra |
| Sena, O presídio federal em Mossoró e a taxa de homicídios (UFRN, 2025); Costa, Modelagem estatística para a taxa de homicídio no RN (UFRN, 2017) | https://repositorio.ufrn.br/handle/123456789/62498 | homicídio no estado | SIM | não: só o estado; PDF em imagem |
| Nunes, Planejamento turístico em Santa Cruz (UFRN) | https://repositorio.ufrn.br/handle/123456789/46229 | furto, roubo e violência doméstica em Santa Cruz, 2016 a 2021 | Delegacia | não: inquéritos, e gráfico sem número escrito |

### Bloqueados ou fora do ar

- UERN 362 (TCC sobre violência) e UNIRN 224: erro 404.
- LEVS 3757 e Ágora 8068925 (homicídio e turismo de eventos em Mossoró): não abriram.
- UFRN 24a88180 e 0c618c16 (Direito): o repositório devolve uma página vazia no lugar do PDF.

### Mapas de pontos que valeria georreferenciar

- Alexandre Filho (UFRN, 2025), p. 14 em diante: 885 ocorrências de roubo atendidas pela PM em Natal.

### Autores ou órgãos cujo banco valeria pedir

- OBVIO/UFRN: banco de mortes violentas e de roubo e furto de veículos por bairro e ano, 2011 a 2021 (usado em 6 dos trabalhos acima).
- COINE/SESED-RN: roubo e furto por bairro.

### Buscas feitas

- Oasisbr, Google e Google Acadêmico com Natal, Mossoró, Parnamirim, Caicó, São Gonçalo e Macaíba, cruzados com homicídio, roubo, furto, veículos, violência doméstica e sexual.

## RR

"Violência doméstica" de Alencar e Siqueira: **conferido, é contagem de registros, não amostra.** A p. 5 diz que a SESP-RR entregou os dados por requerimento; são 2.845 ocorrências (1.380 em 2018 e 1.465 em 2019) e os 53 bairros somam exatamente 2.845; maus-tratos a animais somam 42. As linhas ficam. A definição inclui crianças, mulheres e idosos, por isso o nome é "Violência doméstica" e não "contra a mulher".

Barni e Zanette (Rorainópolis): **104 linhas retiradas do CSV.** O artigo (p. 74) diz que são "registros diários" de crimes de um banco cedido pela delegacia; fala em registros e ocorrências, nunca em inquérito, processo ou preso, e não define melhor a unidade. Não é processo judicial nem pessoa. Saíram pela regra 2 (diferença grande sem explicação), porque a base não bate com nenhuma outra: tráfico 16, 21 e 8 em 2019 a 2021 contra 2, 7 e 22 da própria Polícia Civil para o município inteiro; homicídio 2, 1 e 1 contra 2, 7 e 8 do Ministério da Justiça; e 20 a 43 crimes por ano em 2009 a 2013 contra 1.622 a 2.424 ocorrências da SESP-RR. Parece um recorte do que a delegacia digitou, e daria a falsa ideia de 4 furtos e roubos em 2010. Cópia das linhas em arquivo de trabalho, caso a delegacia explique a base.

| estudo | link | crime, cidade, nível, anos | fonte do dado | extraído (n linhas) ou por que não |
|---|---|---|---|---|
| Alencar e Siqueira, teoria do elo em Boa Vista (2021) | https://ojs.brazilianjournals.com.br/index.php/BRJD/article/view/28202 | violência doméstica e maus-tratos a animais, bairro, 2018 e 2019 somados | SESP-RR | 77 linhas de bairro |
| Barni e Zanette, criminalidade em Rorainópolis (Ambiente, 2024) | https://periodicos.uerr.edu.br/index.php/ambiente/article/view/1379 | 10 crimes, sede do município, 2009 a 2021; bairro só em figura (2019 a 2021 somados) | Polícia Civil | não: 104 linhas retiradas, ver nota abaixo |
| Seplan-RR, Informações socioeconômicas dos municípios (2014) | https://seplan.rr.gov.br/acervo/ | total de ocorrências, 11 municípios, 2008 a 2013 | SESP-RR | 66 linhas |
| Carmo, Geografia do crime: estudo de caso em Boa Vista (Editora Iole, 2024) | https://eloi.ioles.com.br/eloi/en/catalog/book/422 | furto e roubo, cidade, 2019 a 2021; mapas por bairro de homicídio, tráfico, furto e roubo | Polícia Civil (boletins) | 6 linhas (totais do texto, p. 133). Bairro só em mapa por faixa, não vira número. Tráfico do livro (330, 370, 301) é quase igual ao que já temos (343, 378, 312), o que dá confiança na base. Homicídio (178, 171, 203) ficou fora: acima dos 114, 91 e 127 do Ministério da Justiça |
| Carmo, artigo no Boletim de Conjuntura 1639 (2023) | https://revista.ioles.com.br/boca/index.php/revista/article/view/1639 | os mesmos dados e mapas do livro | Polícia Civil | não: repete o livro |
| Oliveira, tese (UFC, 2018) e artigo (Unesp, 2018) | https://repositorio.ufc.br/handle/riufc/40235 | homicídio em Boa Vista 2006 a 2016, atos infracionais por bairro de residência | SIM, Vara da Infância | não: SIM já temos; ato infracional é onde o jovem mora, não onde ocorreu |
| Ipea, Dinâmicas da violência em Roraima | https://repositorio.ipea.gov.br | taxas de homicídio, municípios | SIM | não: taxa |
| Seplan-RR, Informativo 009/2023 | https://seplan.rr.gov.br/wp-content/uploads/2023/11/Informativo-009-2023-SEGURANCA-PUBLICA.pdf | estado, 2021 e 2022 | FBSP | não: só estado |
| Mapa da violência em Roraima 2010 a 2017 (REBES 6456) | https://www.gvaa.com.br/revista/index.php/REBES/article/view/6456 | homicídio por município | SIM | não: já temos o SIM |
| Benedetti, violência entre venezuelanos (Textos e Debates) | https://revista.ufrr.br/textosedebates/article/view/5695 | óbitos e notificações, 2009 a 2018 | saúde | não: recorte por nacionalidade |
| Violência sexual infantil em Boa Vista (REAS 23609) | https://acervomais.com.br/saude/article/view/23609 | notificações, cidade | Sinan | não: notificação de saúde |
| Controle social e riscos (Ambiente 202) | https://periodicos.uerr.edu.br/index.php/ambiente/article/view/202 | nenhum | - | não: sem contagem |

### Bloqueados ou fora do ar
- repositorio.ufrr.br:8080 (itens 336, 410, 411, 814, 912), bdtd.ufrr.br (394 e 312) e antigo.ufrr.br (dissertação de Wilson Soler, 2016): não respondem.
- http://www.bdtd.uerj.br/handle/1/23507: não abriu.

### Mapas de pontos que valeria georreferenciar
Nenhum: os mapas de Carmo e de Barni são pintados por bairro.

### Autores ou órgãos cujo banco valeria pedir
- Simone Arruda do Carmo (UFRR): boletins de homicídio, tráfico, furto e roubo por bairro de Boa Vista, 2019 a 2021. É o melhor achado do estado que não virou número.
- Delegacia de Rorainópolis: o que é a base de Barni e Zanette.

### Buscas feitas
Rodadas anteriores em Oasisbr, BDTD, Crossref, Google e Google Acadêmico; mais 2 consultas novas ao Google (homicídio e violência doméstica por bairro de Boa Vista), sem estudo novo.

## SC

### A dica principal: repositorio.ufsc.br/handle/123456789/172594
**Extraído.** O repositório da UFSC pede verificação humana (Cloudflare Turnstile) a quem está fora da rede da universidade, e isso não foi contornado. O PDF aberto veio da cópia pública do Wayback: http://web.archive.org/web/20250429213908/https://repositorio.ufsc.br/xmlui/bitstream/handle/123456789/172594/TCC%20A5%20-%20Evelyn.pdf (60 páginas; também indexado no CORE, id 78553487).
O que ele tem de fato é menos do que a dica dizia: bairro só no **acumulado do período** (furto 2013 a out/2016, 17 bairros; roubo 2011 a out/2016, 19 bairros, só os com 2% ou mais). Por ano e bairro há número apenas para a Trindade (roubo); os outros gráficos por ano são porcentagem. Dos 94 locais com furto e 65 com roubo, o estudo não publica os demais.
Conferência: a série anual soma 46.422 furtos e 11.327 roubos, igual ao texto; Trindade por ano soma 695 contra 696 do acumulado; roubo de 2011 dá 1.557 contra 1.555 do Icom.
Ficou de fora: barra "Jardim..." (966 furtos, 360 roubos), rótulo cortado que pode ser Jardim Atlântico ou Jardim Anchieta; e roubo de veículo (2.113) e em veículo (2.082) da Tabela 2, porque a linha "Automóvel 1.528" está repetida nos dois e a tabela soma 13.047 em vez de 11.327. Roubos da UFSC (campus) por ano, p. 52, são parte da Trindade e não viraram linha.

### Documentos
| estudo | link | crime, cidade, nível, anos | fonte do dado | extraído (n linhas) ou por que não |
|---|---|---|---|---|
| Alves, Roubos e furtos em Florianópolis (UFSC, 2017) | https://repositorio.ufsc.br/handle/123456789/172594 | roubo e furto, Florianópolis, bairro e cidade, 2011 a out/2016 | SSP-SC (GEAC) | 52 linhas (40 de bairro) |
| MPSC 14ª Promotoria, Anuário de Segurança Pública de Chapecó (2024) | https://files.clicrdc.com.br/wp-content/uploads/2024/12/anuario.pdf | roubo por tipo, estupro, disparo de arma, importunação, injúria racial; Chapecó, bairro, 2017 a 2023 | SSP-SC (SISP) | 672 linhas (625 de bairro) |
| Rosa, Lei Maria da Penha nas delegacias (UNESC, 2019) | https://repositorio.unesc.net/items/0065cb0a-447e-409a-9482-2eb0771b8c6e | ameaça e lesão em violência doméstica, 6 cidades, 2011 a 2018 | Polícia Civil de SC | 96 linhas |
| Bueno, Violência em escolas de Florianópolis (UFSC, 2011) | https://labtate.ufsc.br/images/TCC_Mabe_Simm_Milan_Bueno.pdf | homicídio, 10 bairros, 2008 e 2009 somados | SSP-SC | 10 linhas |
| Cichella, Rede de Vizinhos em Criciúma (UNESC, 2021) | https://repositorio.unesc.net/server/api/core/bitstreams/b5542ea3-9675-4e08-b5fa-274acd09adc1/content | furto e roubo, cidade, 2016 a abr/2021 | PM-SC | 12 linhas |
| Icom, Desafios de Florianópolis (2012) | https://www.icomfloripa.org.br/wp-content/uploads/2023/02/SinaisVitais2013-2012.pdf | tráfico, roubo, latrocínio, estupro, cidade, 2008 a 2011 | SSP-SC | 7 linhas |
| Prefeitura de Joinville, caderno Segurança do Plano Diretor (2018) | https://www.joinville.sc.gov.br/wp-content/uploads/2018/04/PDDSREV13.pdf | roubo, cidade, 2012 e 2013 | SSP-SC | 2 linhas |
| Voos, Quem manda nesta cidade? (UFRGS, 2016) | https://lume.ufrgs.br/handle/10183/158257 | homicídio, 2 bairros de Joinville, 2015 | jornal A Notícia | 2 linhas |
| Martins e Rosa, Gestão de projetos operacionais (Ordem Pública, 2014) | https://rop.emnuvens.com.br/rop/article/download/65/64 | furto e roubo, São José, jan a jul/2014 | PM-SC | 2 linhas |
| Joinville Cidade em Dados, 14 edições de 2010 e 2013 a 2025 | https://www.joinville.sc.gov.br/publicacoes/joinville-cidade-em-dados-2025/ | nenhum | IPPUJ/Sepur | não: só descreve as polícias; nenhuma edição tem contagem de crimes |
| Icom, Sinais Vitais de Florianópolis (2015) | https://www.icomfloripa.org.br/wp-content/uploads/2023/02/SINAISVITAIS2015.pdf | homicídio doloso, latrocínio, lesão seguida de morte, lesão corporal; cidade, 2010 a set/2015 | SSP-SC (NUGES) | 16 linhas. Fora: lesão de 2013 (4.088 impresso, mas o total e a média pedem 4.808) e roubo (2.499 em 2011 a 2.868 em 2015), que contradiz os 1.557 e 2.450 da mesma SSP em Alves e no Icom 2012 |
| Icom, Sinais Vitais de Palhoça (2011) | https://www.icomfloripa.org.br/wp-content/uploads/2023/02/Sinais-Vitais-2011-Palhoca.pdf | homicídio, cidade, 1996 a 2010 | SIM | não: é o SIM, que já temos; lido por OCR, sem bairro |
| Icom, Sinais Vitais 2016 (criança) e 2018/2019 | https://www.icomfloripa.org.br/sinais-vitais/ | violência sexual notificada, cidade | saúde | não: notificação de saúde, sem bairro; a de 2018/2019 não traz crime |
| Lüdtke, Medidas protetivas (Acadepol, 2024) | https://revista.acadepol.sc.gov.br/ciencias-policiais/article/view/57 | violência doméstica, Itapoá, 2021 a 2023 (332, 401 e 495) | Polícia Civil | não: data/SC já tem violência doméstica por cidade e natureza nesses anos |
| Ciências Policiais em Revista, vol. 4, 2024 | https://acadepol.sc.gov.br/wp-content/uploads/2024/12/Ciencias-Policiais-em-Revista-2024-2.pdf | "comparação 2019-2023" é lavagem de dinheiro no estado | Polícia Civil | não: só estado |
| Padrões dos CVLI em SC (Acadepol, 2023) | https://revista.acadepol.sc.gov.br/ciencias-policiais/article/view/38 | CVLI, estado e regiões, 2020 a 2022 | Polícia Civil | não: região só em porcentagem |
| Estupro de vulneráveis em Blumenau (Acadepol) | https://revista.acadepol.sc.gov.br/ciencias-policiais/article/view/13 | 55 inquéritos de 2017 | DPCAMI | não: amostra de inquéritos |
| Acadepol, artigos 41, 55, 56 e 58 e dossiê Psicologia Policial (2023) | https://revista.acadepol.sc.gov.br/ciencias-policiais | maus-tratos, pornografia de vingança, assédio, plantões, 58 noticiados | Polícia Civil | não: estado, amostra ou bairro com nome fictício |
| Câmeras na PM (UDESC, 2026) | https://repositorio.udesc.br | atendimentos da PM em Florianópolis, 2016 a 2022 (403.887) | PM-SC | não: todo despacho, crime ou não |
| Farias, Medidas protetivas e idosas em Criciúma (UNESC) | http://repositorio.unesc.net/handle/1/4204 | violência contra idosas, 2012 a jun/2015 | SSP-SC | não: só idosas, região sem definição clara, resto do gráfico sem número |
| Grande Santa Luzia, Criciúma (UNESC) | http://repositorio.unesc.net/handle/1/6470 | ocorrências da PM no setor, 2016 a mar/2018 (3.374, 4.052, 974) | 9º BPM | não: todos os atendimentos da PM, e o setor junta vários bairros |
| UNESC: 373, 442, 1888, 4220, 5141, 11195, 11456, ato infracional | http://repositorio.unesc.net | violência doméstica, criança, tráfico | saúde, Conselho Tutelar | não: taxa, notificação de saúde ou sem número por lugar |
| Magri, Violências para além da escola (UFFS) | https://rd.uffs.edu.br/handle/prefix/1255 | ocorrências com alunos, Chapecó | DPCAMI | não: recorte de 140 casos escolhidos |
| UFFS: 1697, 1984, 3131, 3721, 4084, 5024, 6071, 7886, 8200 | https://rd.uffs.edu.br | Chapecó e outros | vários | não: inquéritos antigos selecionados, entrevistas, só taxa estadual ou fora de SC |
| Monteiro, produção social da violência em SC (USP, 2019) | https://teses.usp.br/teses/disponiveis/8/8132/tde-25102019-185349/ | homicídio, 1980 a 2016 | SIM | não: taxas do SIM |
| Boletim epidemiológico n. 2 (Prefeitura de Florianópolis, 2017) | https://www.pmf.sc.gov.br/arquivos/arquivos/pdf/28_12_2017_11.28.19.ff8c754b3f12ecc6d8f97f801fd891dd.pdf | morte por agressão, 4 distritos sanitários | SIM | não: distrito só em porcentagem |
| Lima da Costa, policiamento comunitário em Lages (UFRGS) | https://lume.ufrgs.br/handle/10183/56573 | opinião de moradores | questionário | não: questionário |
| EIV Rolando Gurske, Joinville (2022) | https://www.joinville.sc.gov.br | ocorrências 2008 a 2012 | "SC em dados" | não: total da cidade em gráfico sem natureza |
| UDESC: Campos, Laureth, Horstmann, Silva, Pires, Zelindro (2) | https://repositorio.udesc.br | homicídio, violência doméstica | SIM, TJSC | não: taxas, processos judiciais ou entrevista |
| Tendência por microrregião (Estrabão, 2022); mortalidade externa (Acervo Saúde) | https://revista.estrabao.press/index.php/estrabao/article/view/22 | homicídio | SIM | não: taxa por região |
| Policiamento orientado (RBSP 451); CNMP 2022; feminicídio 2019-2024 (Dom Helder) | http://dx.doi.org/10.18623/rvd.v23.6191 | vários, estado | PM, MP | não: sem número por cidade ou bairro |
| Neves (Uninove); Sorocaba (REVGEO 3842) | https://bibliotecatede.uninove.br/handle/tede/3354 | furto e roubo em outras cidades | SSP-SP | não: não é SC |
| Monteiro, dinâmica das taxas de homicídio em SC (UFSC, 2009) | https://repositorio.ufsc.br/handle/123456789/93109 | homicídio, estado, Florianópolis e Joinville, 1996 a 2008 | SIM e jornal | não: aberto pelo Wayback; taxas do SIM e porcentagens, sem bairro |
| Jesus, adoecimento na agroindústria (UFSC, 2018) | https://repositorio.ufsc.br/handle/123456789/198386 | nenhum | - | não: não trata de crime |
| Criminalidade e valor do metro quadrado (DRD 5426) | https://www.periodicos.unc.br/index.php/drd/article/view/5426 | furto, roubo e homicídio por bairro | - | não: é Belo Horizonte |
| Homicídio em Navegantes em 2009 (Ordem Pública, 2013) | https://rop.emnuvens.com.br/rop/article/view/58 | homicídio, 8 bairros de Navegantes, 2009 | 25º BPM | não: gráfico por bairro sem rótulo nem escala. A forma da curva e os 26% e 19% do texto sugerem 7, 5, 4, 3, 3, 2, 2 e 1 (27 casos), mas isso é dedução, não número impresso |
| Mobilidade criminal e cartas de controle (Ordem Pública 19) | https://rop.emnuvens.com.br/rop/article/view/19 | método estatístico | - | não: sem contagem por lugar |

### Bloqueados ou fora do ar
Tudo em repositorio.ufsc.br, atrás de verificação humana e sem PDF no Wayback nem no CORE (que responde 403). Uma pessoa consegue baixar abrindo o link no navegador. Em ordem de interesse:
- https://repositorio.ufsc.br/handle/123456789/271404 e https://repositorio.ufsc.br/handle/123456789/271788: dois TCCs de 2025, um sobre chamadas ao 190 da Lei Maria da Penha na Grande Florianópolis (2019 a 2025) e outro sobre medidas protetivas por território de Florianópolis. Não abertos: a ligação entre número e título não foi conferida, e medida protetiva é decisão judicial, não crime.
- https://repositorio.ufsc.br/handle/123456789/122299: criminalidade e economia em Florianópolis (série no tempo).
- https://repositorio.ufsc.br/handle/123456789/271409: violência no Complexo Monte Cristo (2025). Pelo resumo, trata de violência policial, qualitativo.
- 86752, 111886, 254922, 260886, 262897, 265132, 274315, 276681, 215897, 230903: não abertos.
Outros: biblioteca de TCCs da PMSC (Pergamum) sem texto aberto; UNESC 10813 não autorizado pelo autor.

### Mapas de pontos que valeria georreferenciar
Nenhum encontrado.

### Autores ou órgãos cujo banco valeria pedir
- Evelyn Fogaça Alves e NIPP/UFSC, ou a GEAC da SSP-SC: 11.327 roubos (2011 a 2016, com data, turno e logradouro) e 46.422 furtos (2013 a 2016) de Florianópolis, bairro a bairro.
- 14ª Promotoria de Chapecó: roubo nos bairros fora dos 12 que o anuário publica, 2017 a 2023.

### Buscas feitas
Rodadas anteriores em Oasisbr, BDTD, Crossref, Google e Google Acadêmico, e nos repositórios de UNESC, UDESC, UFFS e na revista Ordem Pública (títulos das 14 edições que o arquivo do site lista). Nesta continuação, 22 consultas pagas (Google e Google Acadêmico) para Florianópolis, Joinville, Blumenau, Itajaí, Balneário Camboriú, Criciúma, Lages, São José, Tubarão, Macapá e Boa Vista. As duas últimas rodadas só trouxeram estudos presos na UFSC. Para Blumenau, Itajaí e Balneário Camboriú não apareceu nenhum estudo com número por bairro.

## TO

| estudo | link | crime, cidade, nível, anos | fonte do dado | extraído (n linhas) ou por que não |
|---|---|---|---|---|
| Ribeiro, Ambiente urbano e criminalidade letal (UFT, 2023) | http://hdl.handle.net/11612/7048 | homicídio doloso, Palmas, setor e quadra, 2012 a 2021 (soma dos 10 anos) | SSP-TO | 30 linhas: os 10 primeiros de cada região (gráficos com rótulo). O resto está só em mapa de calor |
| Ribeiro, mesmo tema (RBSP, 2026) | https://revista.forumseguranca.org.br/rbsp/article/view/2075 | igual à dissertação | SSP-TO | não: repete os três gráficos |
| Lamounier, Violência contra a pessoa idosa em Palmas (UFT/Esmat, 2018) | http://hdl.handle.net/11612/994 | crimes contra idosos, Palmas, bairro e ano, 2012 a 2017 | PC-TO, delegacia do idoso (procedimentos no e-Proc) | 64 linhas; soma bate em todos os anos (80, 63, 43, 28, 60, 27). As tabelas de ameaça, injúria e lesão por bairro (n de 21 a 54) ficaram de fora |
| Carvalho, Investimento em segurança e políticas para as mulheres (UFT, 2017) | http://hdl.handle.net/11612/683 | violência doméstica, Palmas, cidade, 2014 a 2016 | PM-TO | 3 linhas |
| Silva, Gestão do 2º BPM em Araguaína (UFT, 2016) | http://hdl.handle.net/11612/1823 | homicídio, tentativa, roubos por tipo, Araguaína, cidade, 2013 a out/2016 | PM-TO | 20 linhas; os percentuais do texto conferem com as somas |
| Araújo, Violência sexual infantojuvenil em Araguaína (UFNT, 2023) | http://hdl.handle.net/11612/6744 | estupro de vulnerável, Araguaína, cidade, 2014 a 2019 | SSP-TO | 6 linhas (só vítimas até 17 anos); 2020 do estudo (79) está perto do oficial (76) |
| Silva, Disconzi e Silva, A segurança pública em Gurupi (Cereus, 2017) | https://ojs.unirg.edu.br/index.php/1/article/view/1239 | furto, roubo, latrocínio, Gurupi, cidade, 2011 a 2015 | PM-TO, 4º BPM | 9 linhas |
| Disconzi, Política municipal de segurança: roubo e furto em Gurupi (UFT, 2018) | http://hdl.handle.net/11612/1072 | furto e roubo por tipo, Gurupi, cidade, 2014 a 2017 | PM-TO, 4º BPM | 32 linhas; soma bate |
| Justiça restaurativa em Gurupi (Redalyc 321160569008) | https://www.redalyc.org/journal/3211/321160569008/321160569008.pdf | mesmos números de Disconzi | PM-TO | não: repete |
| Feller, População carcerária do sul do Tocantins (UFT, 2019) | http://hdl.handle.net/11612/1171 | furto, roubo, estupro, ameaça, estelionato, lesão, Gurupi, cidade, 2014 a 2017 | SSP-TO | 22 linhas. Roubo de 2014 impresso como "22" (erro de digitação): fora. Roubo de 2015: fica o da PM (836), maior que o da SSP (536) |
| Aguirre, Homicídios em Miracema (UFT, 2021) | http://hdl.handle.net/11612/4285 | crimes contra a vida (tentados e consumados), Miracema, setor e ano, 2015 a 2020 | PM-TO, 57 boletins | não: gráficos sem rótulo. A leitura pela grade dá a soma exata do texto em todos os anos; ver "Dúvidas" |
| Almeida, Dimensão territorial da violência em Palmas (UFT, 2021) | http://hdl.handle.net/11612/3307 | homicídio, Palmas, região, 2018 e 2019 | SSP-TO | não: soma 104, o Ministério da Justiça tem 148, sem explicação |
| Santos, Violência intrafamiliar em Araguaína (UFNT, 2022) | http://hdl.handle.net/11612/7071 | violência contra crianças, Araguaína, bairro, 2020 | Conselho Tutelar | não: mapa por faixa de cor, atendimento do conselho |
| Carneiro et al., Desorganização social e criminalidade violenta (RBSP, 2023) | https://revista.forumseguranca.org.br/index.php/rbsp/article/view/1546 | CVLI e roubo, Palmas, quadra, 2018 | PM-TO | não: mapa de taxa por faixa de cor |
| Cruz, Análise da criminalidade em Palmas (Informe Gepec) | https://e-revista.unioeste.br/index.php/gepec/article/view/4794 | furto, roubo, homicídio, Palmas, quadra, 2007 e 2009 | PM-TO/SIOP | não: só regressão, sem contagem |
| Pesquisa "mapa da criminalidade em Palmas" (Conexão Tocantins, 2011) | https://conexaoto.com.br/2011/02/21/pesquisa-inedita-traca-o-mapa-da-criminalidade-em-palmas | Palmas, quadra, 2005 a 2009 | SIOP | não: notícia sobre a dissertação de Cruz |
| Silva Neto, Participação na gestão da segurança (UFT, 2024) | http://hdl.handle.net/11612/7858 | ocorrências gerais, TO, 2022 a 2024 | SSP-TO | não: total de ocorrências, estado já publica |
| Morais, Espacialização da violência no Bico do Papagaio (UFNT, 2023) | http://hdl.handle.net/11612/7046 | taxas por município, 2019 a 2021 | SSP-TO | não: taxa em gráfico; anos já publicados |
| Pinto, Conselhos comunitários de segurança (UFT) | http://hdl.handle.net/11612/8202 | taxas, Guaraí e Araguatins | SSP-TO | não: só taxa |
| Alves, Territórios marcados pelo medo (UFT/Esmat, 2025) | http://hdl.handle.net/11612/8029 | homicídio, Araguaína, cidade, 2014 a 2017 | Ipea/SIM | não: já temos o SIM; sem bairro |
| Nobre, Perfil dos atores da violência doméstica em Palmas (UFT, 2022) | http://hdl.handle.net/11612/6091 | processos, Palmas, 2018 a 2021 | TJTO | não: processo judicial |
| Marques, Violência doméstica no e-Proc (UFT, 2017) | http://hdl.handle.net/11612/343 | processos por comarca, 2013 a 2015 | TJTO | não: processo judicial, sem bairro |
| Silva, feminicídio e violência doméstica no 4º BPM (REASE 13946) | https://periodicorease.pro.br/rease/article/view/13946 | violência doméstica, Gurupi, 2022 e 2023 | PM-TO | não: o estado já publica esses anos |
| Unitins 3572, Violência urbana 2009 a 2017 | https://revista.unitins.br/humanidadeseinovacao/article/view/3572 | notificações, municípios | SINAN | não: atendimento de saúde |
| Unitins 8315, Violência de gênero em Palmas 2018 a 2021 | https://revista.unitins.br/humanidadeseinovacao/article/view/8315 | notificações, Palmas | SINAN | não: sem bairro, atendimento de saúde |
| Bazzoli, Perfil da violência contra a mulher em Palmas (Esmat, 2023) | https://revista.esmat.tjto.jus.br/revista_esmat/article/view/563 | Palmas | processos | não: amostra de processos |

Abertos e sem número de crime por local (lidos por triagem de tabela, legenda e palavra): UFT 195, 1164, 1169, 2569, 3030, 3501, 3534, 3628, 3682, 4638, 4997, 5010, 5321, 5745, 6262, 6671, 6701, 6818, 6822, 7114, 7161, 7362, 7505, 7647, 7726, 7880, 8166, 8301, 8425, 8661, 8897, 9002 (endereço http://hdl.handle.net/11612/NÚMERO); Ateliê Geográfico 64364; Cesaf/MPTO 170; Esmat 37; Geoamazônia 16758; Ipea sobre TO; JNT/Facit 2235, 3151, 3245, 3457; JRG 2226, 3345; PUC Goiás 27453; REASE 30991; RIBSP 184; SciELO Preprints 12721; Revista Tópicos; UnirG 368, 3482; MJ 4639 (polícia comunitária em Araguaína); Sustenere 8123; Afya (2 TCCs sobre violência sexual em Palmas); UFU 16122 (segregação em Palmas).

### Bloqueados ou fora do ar
- Capítulo 9 de "Planos de Bairro" (Jardim Aureny IV, Palmas): https://www.researchgate.net/publication/411757760 (403)
- PUC Goiás, tede/4160 e tede/2183: https://tede2.pucgoias.edu.br/bitstream/tede/4160/2/ (erro 500)
- Geosaberes 5548044: https://dialnet.unirioja.es/descarga/articulo/5548044.pdf (sem resposta)
- Dissertação de Francisco Viana Cruz (criminalidade em Palmas, 2005 a 2009) e a de Bitencourt (2019, homicídios em Palmas 2012 a 2017, dados do IML): não achadas em texto aberto.

### Mapas de pontos que valeria georreferenciar
- Ribeiro 2023, Figuras 13 a 19: pontos de homicídio em Palmas, 2012 a 2021.
- Santos 2023, Mapas 5 e 6: violência contra crianças por bairro em Araguaína.

### Autores ou órgãos cujo banco valeria pedir
- SSP-TO: planilha de homicídios de Palmas 2012 a 2021 com bairro ou quadra (usada por Ribeiro).
- PM-TO, SIOP e Coordenação de Análise Estatística: roubo e CVLI por quadra, 2018 (Carneiro e Rodrigues) e 2005 a 2009 (Cruz).
- SSP-TO: 110.908 ocorrências de Araguaína, jul/2013 a fev/2022 (Araújo).

### Dúvidas

- Cobertura revista: as 64 linhas de cidade com dado da PM (Palmas, Araguaína, Gurupi) passaram de `completo` a `parcial: só registros da PM`; em Gurupi a SSP conta quase o dobro de furtos (1.345 contra 741 em 2014). Os 6 anos de Lamounier seguem `completo`: cada tabela lista todos os bairros com caso e a soma bate com o total impresso.
- Pista fora dos estudos: https://crimebrasil.com.br/metodologia diz ter ocorrências da SSP-TO com bairro. Não conferi nem baixei; vale achar a fonte oficial.
- Miracema (Aguirre): os números lidos na grade estão em arquivo de trabalho, fora do estudos.csv, porque o gráfico não tem rótulo.
- Araguaína: "homicídio" da PM (48 em 2013, 35 em 2014) é menor que o SIM (70 e 64), que conta a morte onde ela ocorre.
- Gurupi, furto: 2011 a 2013 vem da PM (cerca de 700 por ano) e 2014 a 2017 da SSP (cerca de 1.300). Não são uma série única.
### Buscas feitas
Oasis (48 consultas), BDTD, repositório da UFT (18 termos), OpenAlex, Serper e Google Acadêmico (cerca de 34 no total). As duas últimas rodadas não trouxeram estudo novo com número por bairro.
