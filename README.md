# crime-livre

Mapa dos roubos no Brasil, do país até a rua, feito só com dados públicos. São 3.663.914 roubos em 4.090 cidades de 23 estados. A lista abaixo reúne 381 fontes de dados de crime dos 26 estados, do DF e do Brasil.

## Rodar

```
pnpm install
pnpm dev
```

Abra http://localhost:3000.

## Publicar

```
pnpm wrangler login
pnpm run deploy
```

Vai para a Cloudflare, em https://crime.felipe.software. Para ver a versão final antes, rode `pnpm build` e `pnpm start`.

## Fontes

Clique no estado para abrir. **em uso** marca o que já está em `data/`; o resto ainda não foi usado. O status de cada estado está em [FONTES.md](FONTES.md).

<details>
<summary><b>Acre</b> (16)</summary>

| Fonte | Dados |
| --- | --- |
| [SEJUSP-AC](https://sejusp.ac.gov.br/estatisticas/) | estatísticas **em uso** |
| [SEJUSP-AC](https://app.powerbi.com/view?r=eyJrIjoiOTY3OTdkZjUtYTI3OS00YzZlLTliNzItOTcxYmMyMDcxOWY4IiwidCI6IjdmZDRjZTRmLWRjN2UtNDZhMS04ODlhLTg4OWI1ZWFhYjVmZiJ9) | painel Roubos e Furtos **em uso** |
| [Polícia Civil](https://pc.ac.gov.br/wp-content/uploads/2026/01/2025-Relatorio-MVI-Anual-2025-1.pdf) | mortes violentas por município, 2024 e 2025 |
| [Polícia Civil](https://pc.ac.gov.br/wp-content/uploads/2026/06/202605-Relatorio-MVI-Maio-2026-v1.pdf) | homicídio por município em maio de 2025 e de 2026 |
| [Polícia Civil](https://pc.ac.gov.br/wp-content/uploads/2026/04/202602-Relatorio-VD-Fev-2026-v2.pdf) | violência doméstica por município, fev/2026 |
| [Polícia Civil](https://pc.ac.gov.br/wp-content/uploads/2025/11/202510-Relatorio-de-Viol-Dom-e-Famil-contra-a-Mulher-Out-2025.pdf) | violência doméstica até outubro de 2025 por município |
| [MP-AC](https://nat.mpac.mp.br/indicadores-de-roubos/) | roubo por município e por bairro de Rio Branco, 2023 e 2024 |
| [MP-AC](https://www.mpac.mp.br/wp-content/uploads/11_INFORMATIVO_MENSAL_NOV_2023.pdf) | informativo de novembro de 2023: mortes violentas por município e roubo |
| [MP-AC](https://nat.mpac.mp.br/wp-content/uploads/2025/04/03_INFORMATIVO-MENSAL_MAR_2025.pdf) | mortes violentas por regional, 1º trimestre de 2024 e de 2025 |
| [MP-AC](https://www.mpac.mp.br/wp-content/uploads/Anuario_MPAC_2023_completo.pdf) | Anuário de Indicadores de Violência 2013 a 2022, com quadros por município |
| [MP-AC](https://www.mpac.mp.br/wp-content/uploads/Realidades-Segunda-Edicao-2023-1.pdf) | feminicídio por município, 2018 a 2022 |
| [MP-AC](https://feminicidometro.mpac.mp.br/) | feminicídio consumado e tentado por município, 2018 a nov/2026 |
| [Jornal A Gazeta do Acre](https://agazetadoacre.com/2026/12/noticias/geral/acre-registra-127-vitimas-de-homicidio-em-11-meses-veja-numeros-por-municipio/) | homicídio por município nos 11 primeiros meses de 2026 |
| [Polícia Civil](https://pc.ac.gov.br/painel-de-indicadores-bi/) | painel de mortes violentas e ocorrências por tipo |
| [MP-AC](https://nat.mpac.mp.br/wp-content/uploads/2025/11/10_INFORMATIVO-MENSAL_OUT_2025.pdf) | roubo e mortes violentas por município, jan a out de 2024 e de 2025 |
| [MP-AC](https://www.mpac.mp.br/wp-content/uploads/ANUARIO_MPAC_2025.pdf) | mortes por município e roubo por regional, 2015 a 2024 |

</details>
<details>
<summary><b>Alagoas</b> (15)</summary>

| Fonte | Dados |
| --- | --- |
| [SSP-AL / NEAC](https://dados.al.gov.br/catalogo/dataset/84d4489d-edb6-4b87-97d7-fe48d410c684) | microdados de mortes violentas **em uso** |
| [SSP-AL](https://dados.al.gov.br/catalogo/dataset/boletim-mensal-de-estatitica-criminal-2023) | boletins mensais de 2023 |
| [SSP-AL](https://dados.al.gov.br/catalogo/dataset/boletins-mensais-de-estatisticas-criminais-2024) | boletins mensais de 2024 |
| [SSP-AL](https://dados.al.gov.br/catalogo/dataset/boletins-mensais-de-estatisticas-criminais-2026) | boletins mensais de 2026 |
| [SSP-AL](https://dados.al.gov.br/catalogo/dataset/84d4489d-edb6-4b87-97d7-fe48d410c684/resource/546e1b4f-4cb7-44ac-9dcc-1c33dc213b6c/download/cvli_microdados_alagoas_2012_novembro_de_2026.csv) | microdados de mortes violentas, 2012 a nov/2026 |
| [SSP-AL](https://seguranca.al.gov.br/wp-content/uploads/2025/02/BOLETIM-ANUAL-CVLI-ALAGOAS-2024.pdf) | boletim anual de 2024: mortes violentas por município e região |
| [SSP-AL](https://seguranca.al.gov.br/wp-content/uploads/2026/03/BOLETIM-ANUAL-CVLI-ALAGOAS-%E2%80%93-2025.pdf) | boletim anual de 2025: mortes violentas por município e mês |
| [USP](https://teses.usp.br/teses/disponiveis/8/8136/tde-26112026-172406/publico/2026_DhiegoAntonioDeMedeiros_VCor.pdf) | tese de 2026 sobre violência em Alagoas, com municípios e bairros |
| [UFU/Hygeia](https://seer.ufu.br/index.php/hygeia/article/download/69021/38206/332190) | homicídio por bairro de Maceió, 2015 a 2017 |
| [UFAL Arapiraca](https://ud10.arapiraca.ufal.br/repositorio/publicacoes/4199) | ocorrências por bairro de Arapiraca, 2016 a 2019 |
| [Artigo com dados da SSP-AL via LAI](https://ojs.studiespublicacoes.com.br/ojs/index.php/cadped/article/download/6761/4260/18171) | mortes violentas de 2021 por município e bairro de Maceió |
| [Saúde-AL](https://www.saude.al.gov.br/wp-content/uploads/2025/11/Boletim-Epidemiologico-No-12-Violencia-contra-Meninas-e-Mulheres-em-Alagoas1.pdf) | violência contra meninas e mulheres por município, 2020 a 2024 |
| [TNH1](https://www.tnh1.com.br/amp/nid/bairro-de-maceio-lidera-agressoes-registros-de-agressoes-contra-mulheres-aponta-levantamento/) | violência doméstica por bairro de Maceió, jan a jun/2025 |
| [Crime Brasil](https://crimebrasil.com.br/cidade/al/maceio) | roubo e homicídio, 101 cidades e bairros, 2025 e 2026 |
| [Crime Brasil](https://crimebrasil.com.br/estado/alagoas) | página do estado com a lista de cidades |

</details>
<details>
<summary><b>Amapá</b> (12)</summary>

| Fonte | Dados |
| --- | --- |
| [SEJUSP-AP](https://lookerstudio.google.com/embed/u/0/reporting/3385d6c6-a741-4bca-adca-6d2567e76ba7/page/QZy5D) | painel Estatística Amapá **em uso** |
| [SEJUSP-AP](https://sejusp.portal.ap.gov.br) | página geral |
| [Ipea](https://repositorio.ipea.gov.br/bitstreams/84bba25d-3c92-4025-837d-a6279a93c5f7/download) | homicídio médio por município, 2018 a 2020 |
| [UFPA](https://www.ppgsp.propesp.ufpa.br/ARQUIVOS/editais/Edital%202020/ARTIGO%204_Territ%C3%B3rio%20e%20Viol%C3%AAncia%20Urbana%20%28...%29Crimes%20Violentos%20Letais%20em%20Macap%C3%A1-Amap%C3%A1.pdf) | mortes violentas por bairro de Macapá, 2013 a 2015 |
| [Mercator/SciELO](https://www.scielo.br/j/mercator/a/dw53XdNyq4zSjYKbmKS3WVh/?lang=pt) | mortes violentas por bairro de Macapá |
| [UFG/Ateliê Geográfico](https://revistas.ufg.br/atelie/article/download/81832/45472/442753) | mortes violentas e tráfico na zona sul de Macapá, 2020 e 2021 |
| [MP-AP](https://mpap.mp.br/noticia/mp-ap-divulga-mapa-estatistico-da-violencia-domestica-no-amapa) | 2.342 casos de violência doméstica de 2022 divididos por município |
| [Estudo com SINAN](https://www.nucleodoconhecimento.com.br/saude/epidemiologico-da-violencia/amp) | violência contra a mulher por município, 2019 a 2023 |
| [SEJUSP-AP](https://sejusp.portal.ap.gov.br/noticia/3009/combate-as-faccoes-11-dos-16-municipios-do-amapa-apresentam-reducao-nas-ocorrencias-violentas-em-2024) | variação das mortes violentas por município em 2024 |
| [Crime Brasil](https://crimebrasil.com.br/cidade/ap/macapa) | furto, roubo e mortes por município, 2025 e 2026 |
| [Crime Brasil](https://crimebrasil.com.br/estado/amapa) | página do estado com a lista de cidades |
| [G1 com dado da SEJUSP](https://g1.globo.com/ap/amapa/noticia/2026/01/20/numero-de-roubos-cai-67percent-no-amapa-nos-ultimos-3-anos-aponta-sejusp.ghtml) | roubo em Macapá e no resto do estado, 2022 a 2025 |

</details>
<details>
<summary><b>Amazonas</b> (15)</summary>

| Fonte | Dados |
| --- | --- |
| [SSP-AM](https://services3.arcgis.com/5yrshRp0yzXAppIi/arcgis/rest/services/Roubos_Manaus_2021/FeatureServer) | roubos em Manaus em 2021 **em uso** |
| [SSP-AM](https://services3.arcgis.com/5yrshRp0yzXAppIi/ArcGIS/rest/services/Camada_de_Roubos_de_2025_para_visualiza%C3%A7%C3%A3o/FeatureServer) | pontos de roubo de 2025 **em uso** |
| [SSP-AM](https://www.ssp.am.gov.br/ssp-dados/) | estatísticas do estado **em uso** |
| [SSP-AM](https://app.powerbi.com/view?r=eyJrIjoiYWQ1OTI2ODUtZjg2OS00NmJhLTgzMmUtNGI0ZjI3OGYxNWVlIiwidCI6Ijg1NDczOTk4LTFmODEtNDAxMS1iYzk3LTg3YWUwNGU2MTIwNCJ9) | painel de dados **em uso** |
| [SSP-AM](https://services3.arcgis.com/5yrshRp0yzXAppIi/ArcGIS/rest/services/HOMICIDIOS_25/FeatureServer) | homicídio por bairro, 2025 e 2026 **em uso** |
| [SSP-AM](https://services3.arcgis.com/5yrshRp0yzXAppIi/ArcGIS/rest/services/Bairros_Manaus/FeatureServer) | mortes violentas por bairro de Manaus, 2010 a 2014 **em uso** |
| [SSP-AM](https://anuarioamsegpub-geoseguranca.hub.arcgis.com/) | mapas do Anuário |
| [SSP-AM](https://www.ssp.am.gov.br/wp-content/uploads/2026/03/Anuario_do_Amazonas_de_Seguranca_Publica_2026-1.pdf) | Anuário 2026 |
| [Observatório da Assembleia](https://www.observatoriodeseguranca.site/painel-criminal/index.html) | mortes, roubo e furto por município e bairro de Manaus, 2017 a 2026 |
| [Observatório da Assembleia](https://www.observatoriodeseguranca.site/municipios) | mortes, roubo e furto lado a lado nos municípios, 2024 a 2026 |
| [Observatório da Assembleia](https://www.observatoriodeseguranca.site/dados-abertos) | arquivos para baixar |
| [Assembleia do AM](https://observatoriocsp.aleam.gov.br/) | endereço oficial do Observatório |
| [SSP-AM](https://www.ssp.am.gov.br/wp-content/uploads/2025/05/Anuario-2025-SSP-AM.pdf) | homicídio por município 2017 a 2024 (Quadro 5) |
| [UFAM](https://tede.ufam.edu.br/bitstream/tede/9179/4/Disserta%C3%A7%C3%A3o_CarolineCruz_PPGEOG.pdf) | homicídio, roubo e tráfico por bairro de Manaus, 2016 a 2020 |
| [UEA](https://periodicos.uea.edu.br/index.php/novahileia/article/download/2673/1461) | homicídio nos 10 bairros da Zona Norte de Manaus, 2015 a 2017 |

</details>
<details>
<summary><b>Bahia</b> (21)</summary>

| Fonte | Dados |
| --- | --- |
| [SSP-BA](https://www.ba.gov.br/ssp/publicacoes/87697/microdados-veiculos) | microdados de veículos **em uso** |
| [SSP-BA](https://www.ba.gov.br/ssp/publicacoes/87700/outros-delitos-estado) | outros delitos por município **em uso** |
| [SEI e SSP-BA](https://www.ba.gov.br/sei/sites/site-sei/files/2026-07/anuario_de_seguranca_publica_da_bahia_2026.pdf) | mortes por município, 2012 a 2025, e bairro de Salvador |
| [SEI e SSP-BA](https://www.ba.gov.br/sei/sites/site-sei/files/2025-08/anuario_de_seguranca_publica_da_bahia_2025.pdf) | mortes, veículo e roubo a ônibus por município, até 2024 |
| [SSP-BA](https://www.ba.gov.br/ssp/publicacoes/Estat%C3%ADstica) | publicações por município e microdados de mortes de 2023 e 2024 |
| [SEI-BA](https://infovis.sei.ba.gov.br/segurancapublica/) | mortes violentas por região e AISP desde 2012 |
| [Transparência Bahia](https://www.transparencia.ba.gov.br/PainelEstatisticoSegurancaPublica) | crimes contra a vida e o patrimônio, exporta planilha |
| [Dados Abertos BA](https://dados.ba.gov.br/group/seguranca-publica) | mortes violentas por vítima |
| [Polícia Civil](https://www.ba.gov.br/policiacivil/sites/site-pcba/files/2025-09/Anuario%20PCBA.pdf) | mortes violentas por bairro de Salvador em 2024 e nos 13 municípios da RMS |
| [Instituto Fogo Cruzado](https://api.fogocruzado.org.br/docs) | tiroteios com bairro e coordenada em Salvador e região desde jul/2022 |
| [Ciência & Saúde Coletiva](https://www.scielo.br/j/csc/a/MFmGbmLFGjydkDHm74Vvgfr/?format=pdf&lang=pt) | homicídio e tráfico em bairros de Salvador, 2010 |
| [SciELO Preprints](https://preprints.scielo.org/index.php/scielo/preprint/download/13957/26146/26882) | mortes violentas em 160 bairros de Salvador, 2013 a 2022 |
| [UFBA/SEMEAD](https://login.semead.com.br/24semead/anais/download.php?cod_trabalho=2226) | feminicídio por bairro de Salvador, 2017 a 2020 |
| [SSP-BA](https://www.ba.gov.br/ssp/sites/site-ssp/files/2026-11/05_OUTROS_DELITOS_ESTADO.xlsx) | roubo, furto de veículo e estupro, 417 municípios, 2026 **em uso** |
| [SSP-BA](https://www.ba.gov.br/ssp/sites/site-ssp/files/2026-03/05_OUTROS_DELITOS_ESTADO_2025.pdf) | a mesma tabela por município, ano de 2025 **em uso** |
| [SSP-BA](https://www.ba.gov.br/ssp/sites/site-ssp/files/2026-03/05_OUTROS_DELITOS_ESTADO_2024.pdf) | a mesma tabela por município, ano de 2024 **em uso** |
| [SSP-BA](https://www.ba.gov.br/ssp/sites/site-ssp/files/2025-12/05_OUTROS_DELITOS_ESTADO_2023.pdf) | a mesma tabela por município, ano de 2023 **em uso** |
| [SSP-BA](https://app.powerbi.com/view?r=eyJrIjoiMWU4YTgyOTgtMzNhNi00M2UwLWJiNzctZWY4OGY4NWJlNzU3IiwidCI6IjRjZDgzNWY0LTU0NDAtNDA4Zi05M2EzLTk3NWZjMTdjMzg0YSIsImMiOjR9) | mortes violentas e por intervenção policial, 2022 a 2026, com bairro em 14 cidades **em uso** |
| [SSP-BA](https://www.ba.gov.br/ssp/sites/site-ssp/files/2026-11/06_VIOLENCIA_CONTRA_MULHER.xlsx) | crimes com vítima mulher por município, 2026 **em uso** |
| [Dados de Riscos](https://dadosderiscos.com.br/mapa-roubo-furto-veiculos-bahia/) | roubo e furto de veículo por bairro, 335 municípios, 2026 |
| [Cadernos do CEAS](https://portaldeperiodicos.ucsal.br/index.php/cadernosdoceas/article/download/248/222/626) | homicídio em Salvador e nos 10 bairros com mais mortes, 2011 a 2014 |

</details>
<details>
<summary><b>Ceará</b> (13)</summary>

| Fonte | Dados |
| --- | --- |
| [SSPDS-CE](https://www.ce.gov.br/sspds/estatisticas/dados-detalhados/) | dados detalhados **em uso** |
| [Assembleia/Cada Vida Importa](https://app.powerbi.com/view?r=eyJrIjoiY2NhZjJkOGYtNjU5MS00M2JiLTkzZGUtMTI1ZmMwNjk2YmNjIiwidCI6IjMyZWQxZjA4LWNhYjgtNGNmZC05MDE0LWM2ZTljMzVhYTFiMyJ9) | mortes violentas com filtro de município, 2014 a nov/2026 |
| [Assembleia-CE](https://cadavidaimporta.com.br/monitoramento-dos-homicidios/) | página do painel de mortes violentas |
| [SSPDS](https://www.ce.gov.br/sspds/estatisticas/) | relatórios mensais por área (AIS) e registros diários de mortes |
| [O Povo](https://mais.opovo.com.br/reportagens-especiais/roubo-celulares/2026/01/22/impunidade-344-roubos-de-celular-para-um-indiciamento-no-ceara.html) | roubo de celular por município via LAI, 2017 a set/2025 |
| [Diário do Nordeste](https://diariodonordeste.verdesmares.com.br/seguranca/ceara-teve-200-mortes-por-intervencao-policial-em-2025-maior-numero-em-seis-anos-revela-relatorio-1.3774056) | mortes por intervenção policial por município em 2025, via LAI |
| [UECE/UFC](https://www.uece.br/wp-content/uploads/sites/32/2022/06/regional_I.pdf) | roubo, furto e homicídio por bairro, Regional I de Fortaleza, 2007 a 2009 |
| [Mesma série](https://www.uece.br/wp-content/uploads/sites/32/2022/06/regional_II.pdf) | Regional II |
| [Mesma série](https://www.uece.br/wp-content/uploads/sites/32/2022/06/regional_III.pdf) | Regional III |
| [Mesma série](https://www.uece.br/wp-content/uploads/sites/32/2022/06/regional_IV.pdf) | Regional IV |
| [Mesma série](https://www.uece.br/wp-content/uploads/sites/32/2022/06/regional_V.pdf) | Regional V |
| [Mesma série](https://www.uece.br/cesa/wp-content/uploads/sites/32/2022/06/regional_VI.pdf) | Regional VI |
| [Prefeitura de Fortaleza](http://observatoriodamulher.fortaleza.ce.gov.br/) | Lei Maria da Penha, homicídio e feminicídio |

</details>
<details>
<summary><b>Distrito Federal</b> (3)</summary>

| Fonte | Dados |
| --- | --- |
| [SSP-DF](https://www.ssp.df.gov.br/dados-por-regiao-administrativa) | balanço por região administrativa **em uso** |
| [SSP-DF](https://www.arcgis.com/apps/dashboards/23ebbd91a0f84380ac32f58e08f5bafb) | mapa de crimes por região administrativa |
| [SSP-DF](https://anuario.ssp.df.gov.br/) | anuário de segurança pública |

</details>
<details>
<summary><b>Espírito Santo</b> (19)</summary>

| Fonte | Dados |
| --- | --- |
| [SESP-ES](https://dados.es.gov.br/dataset/roubo-a-pessoa) | roubo a pessoa **em uso** |
| [SESP-ES](https://dados.es.gov.br/dataset/roubo-a-pessoa-em-via-publica) | roubo a pessoa em via pública **em uso** |
| [SESP-ES](https://dados.es.gov.br/dataset/roubo-celular) | roubo de celular **em uso** |
| [SESP-ES](https://dados.es.gov.br/dataset/roubo-veiculo) | roubo de veículo **em uso** |
| [SESP-ES](https://dados.es.gov.br/dataset/roubo-bicicleta) | roubo de bicicleta **em uso** |
| [SESP-ES](https://dados.es.gov.br/dataset/roubo-em-comercio) | roubo em comércio **em uso** |
| [SESP-ES](https://dados.es.gov.br/dataset/roubo-em-residecia) | roubo em residência **em uso** |
| [SESP-ES](https://dados.es.gov.br/dataset/roubo-em-transporte-coletivo) | roubo em transporte coletivo **em uso** |
| [SESP-ES](https://dados.es.gov.br/dataset/?organization=sesp-secretaria-de-estado-da-seguranca-publica-e-defesa-social) | 39 conjuntos (homicídio, Maria da Penha, estelionato, roubo, furto) **em uso** |
| [SESP-ES](https://observatorio.sesp.es.gov.br/painel-de-furtos-e-roubos) | furto e roubo por lugar, estelionato e crimes informáticos por bairro, 2018 a 2026 **em uso** |
| [SESP-ES](https://observatorio.sesp.es.gov.br/painel-de-violencia-contra-a-mulher) | violência doméstica e crimes contra a mulher por bairro, 2019 a 2026 **em uso** |
| [SESP-ES](https://observatorio.sesp.es.gov.br/infografico/Perfil) | crimes contra a vida e o patrimônio por município |
| [Estado Presente](https://planejamento.es.gov.br/media/estadopresente/publicacao/Anu%C3%A1rio%20Estadual%20de%20Seguran%C3%A7a%20P%C3%BAblica%20-%202025.pdf?v=1752090520000) | Anuário 2025: homicídio, roubo, furto e estelionato por município e bairro |
| [IJSN](https://ijsn.es.gov.br/Media/PublicacoesAnexos/sumarios/Sum%C3%A1rio%20de%20Informa%C3%A7%C3%B5es%20Criminais%202024.pdf) | crimes violentos por município, 2023 e 2024 |
| [IJSN](https://ijsn.es.gov.br/paineis-interativos/mortes-violentas) | mortes violentas |
| [Prefeitura de Vitória](https://observavix.vitoria.es.gov.br/painel/101) | roubo e furto na cidade |
| [Prefeitura de Vila Velha](https://indicador.vilavelha.es.gov.br/objetivo/16/indicador/999) | roubo em via pública |
| [Ouvidoria-ES](https://ouvidoria.es.gov.br/media/Documentos/Pedidos%20e%20Respostas/Pedidos%20Jul%20a%20Ago%20-%202021.xlsx?v=1665082852000) | pedidos de LAI de 2021, alguns com homicídio por bairro |
| [Controle Interno](https://pci.es.gov.br/media/Relat%C3%B3rios/RelatoriodeAuditoria-Vioencia-contra-a-mulher.pdf) | violência contra a mulher por município, 2021 a 2023 |

</details>
<details>
<summary><b>Goiás</b> (38)</summary>

| Fonte | Dados |
| --- | --- |
| [SSP-GO](https://goias.gov.br/seguranca/estatisticas/) | estatísticas (sem roubo por local) |
| [SSP-GO](https://goias.gov.br/seguranca/wp-content/uploads/sites/56/2026/04/Estatisticas-de-2019-2020-2021-2022-2023-e-2024.pdf) | estatísticas de 2019 a 2024 (sem roubo por local) |
| [SSP-GO](https://goias.gov.br/seguranca/wp-content/uploads/sites/56/2026/04/Estatisticas-de-2025.pdf) | estatísticas de 2025 (sem roubo por local) |
| [IMB com dado da SSP-GO](https://goias.gov.br/imb/wp-content/uploads/sites/29/2019/02/idm2018-327.pdf) | patrimônio, pessoa, sexuais e tráfico, 246 municípios, 2017 **em uso** |
| [IMB com dado da SSP-GO](https://goias.gov.br/imb/wp-content/uploads/sites/29/2016/12/idm2016-8d4.pdf) | patrimônio, pessoa, sexuais e tráfico, 246 municípios, 2015 **em uso** |
| [IMB com dado da SSP-GO](https://goias.gov.br/imb/wp-content/uploads/sites/29/2014/11/idm2012-78c.pdf) | patrimônio, pessoa, sexuais e tráfico por município, 2012 **em uso** |
| [IMB com dado da SSP-GO](https://goias.gov.br/imb/wp-content/uploads/sites/29/2013/04/idm2010-020.pdf) | patrimônio, pessoa, sexuais e tráfico por município, 2011 **em uso** |
| [IMB](https://goias.gov.br/imb/wp-content/uploads/sites/29/2021/10/idm2020_2021-856.pdf) | nota de segurança por município, edição 2020/2021 |
| [IMB/BDE com dado da SSP-GO](https://painelmunicipal.imb.go.gov.br/visao/dados.php?parametros=1%7C0%7CT%7C%7C797%7C%7C%7C%7C1%7C30%7C1%7C1%7C1%7C1) | homicídio doloso nos 246 municípios, 2012 a 2017 (certificado vencido) **em uso** |
| [Corpo de Bombeiros de Goiás](https://dadosabertos.go.gov.br/dataset/base-de-atendimento-geral) | agressões socorridas pelos bombeiros por bairro, 2021 a 2025 **em uso** |
| [IMB/BDE](https://painelmunicipal.imb.go.gov.br/visao/dados.php?parametros=1%7C0%7CT%7C%7C853%7C%7C%7C%7C1%7C30%7C1%7C1%7C1%7C1) | óbitos por agressão nos 246 municípios, 2000 a 2025 (certificado vencido) |
| [IMB/BDE](https://painelmunicipal.imb.go.gov.br/visao/dados.php?parametros=1%7C0%7CT%7C%7C724%7C%7C%7C%7C1%7C30%7C1%7C1%7C1%7C1) | nota de crimes contra o patrimônio por município, edições de 2012 a 2020 (certificado vencido) |
| [MP-GO](https://www.mpgo.mp.br/portal/arquivos/2025/09/10/12_14_04_788_ANU_RIO_DE_CRIMES_DOLOSOS_CONTRA_A_VIDA_3_.pdf) | homicídio por município, 2021 a 2024, e feminicídio |
| [IMB](https://goias.gov.br/imb/wp-content/uploads/sites/29/2025/11/Estudo_008_2025_Indice_de_Desempenho_dos_Municipios_.pdf) | nota de homicídio por município, 2024 |
| [IMB](https://goias.gov.br/imb/wp-content/uploads/sites/29/2017/05/08-idm-seguranca-publica-201705-e5b.pdf) | nota de crimes, 10 melhores e 10 piores municípios, 2016 |
| [Governo de Goiás](https://app.powerbi.com/view?r=eyJrIjoiMGUyNjQ5MGItZjQyOC00NmU3LWJkNzItNTM3ZDc5NTM3MmY3IiwidCI6IjcyZjhkZmFhLWM4MWMtNDU1Ni04YjVjLTA4ZjBlNTUzNjVkYiJ9) | 16 crimes em Mineiros, jan a jun/2025 |
| [UFG](https://repositorio.bc.ufg.br/tedeserver/api/core/bitstreams/8bd3b32b-55d8-43e3-85a5-192d68e0b294/content) | homicídio e tráfico por bairro de Goiânia, mapas de 2010 a 2014 |
| [PM/33º BPM](https://cidadeocidental.go.gov.br/wp-content/uploads/2025/12/6f782f290c9257aa034b3efb1cdb8e54.pdf) | Cidade Ocidental, zona rural: homicídio, roubo e furto, 2016 a 2019 |
| [PM/33º BPM](https://cidadeocidental.go.gov.br/wp-content/uploads/2025/12/af98c9f46fb2fd835763bf3bd6ed1a69.pdf) | Cidade Ocidental: homicídio, roubo e furto, 2017 a 2019 |
| [SSP-GO/NEAC](https://cidadeocidental.go.gov.br/wp-content/uploads/2025/12/beefd7a089b3cd479d71da81c3d39e36.pdf) | homicídio, roubo e furto por bairro, Cidade Ocidental, jan/2017 e jan/2018 |
| [UFG](https://repositorio.bc.ufg.br/riserver/api/core/bitstreams/eaaf6864-4d8d-4968-aff1-3a65daa1783a/content) | homicídios de 2018 em Itaberaí |
| [Prefeitura de Goiânia](https://www.goiania.go.gov.br/html/gabinete_civil/sileg/dados/legis/2024/dc_20240813_000003058_ane_000000001.pdf) | ocorrências da Guarda por região e bairro, 2017 a 2021 |
| [IMB](https://goias.gov.br/imb/wp-content/uploads/sites/29/2024/11/Estudo_008_2024_indice_de_necessidade_de_defensoria.pdf) | mulheres vítimas de violência por comarca |
| [Ipea](https://repositorio.ipea.gov.br/bitstreams/c27f2d13-fd86-4d9c-a86d-53f016fd749c/download) | dinâmica da violência em Goiás, homicídio por município |
| [Observatório Municipal de Anápolis e PM-GO](https://dspace.pm.go.gov.br/bitstreams/6c136da8-a7a7-4f85-85fc-66c10423b4c9/download) | roubo, furto e homicídio em Anápolis, 2017 e 2018 |
| [PM-GO](https://dspace.pm.go.gov.br/server/api/core/bitstreams/3f402dac-ac9a-445d-a580-a12e6eff7c3f/content) | Catalão (AISP 26): furto e roubo mês a mês, 2016 e 2017 |
| [PM-GO](https://dspace.pm.go.gov.br/bitstreams/4430835c-72d9-41ee-8de2-ba171026a1db/download) | Goiânia: roubo e roubo de veículo por bairro, 1º semestre de 2018 |
| [PM-GO](https://dspace.pm.go.gov.br/server/api/core/bitstreams/5023bac3-7221-4f59-8634-cfdc9316e4b7/content) | Goiânia: todas as naturezas e furto e roubo de veículo, 2016 e 2017 |
| [PM-GO](https://dspace.pm.go.gov.br/server/api/core/bitstreams/41982b06-1e89-4947-8bfb-61ecff176a59/content) | Goiânia: tipos de roubo e furto em 2016 |
| [PM-GO](https://dspace.pm.go.gov.br/server/api/core/bitstreams/7c37a0e0-f199-461e-8f3c-7fd34d8c0e80/content) | Goiânia: roubo e furto de veículo mês a mês, 2012 a 2014 |
| [PM-GO](https://dspace.pm.go.gov.br/server/api/core/bitstreams/3b1db2c8-b6f3-4cab-a954-b278e581b7df/content) | Goiânia: furto a residência por bairro da região noroeste, 2013 e 2014 |
| [PM-GO](https://dspace.pm.go.gov.br/server/api/core/bitstreams/baf29ce2-33df-454e-abad-b881124d352c/content) | furto e roubo em 2 bairros de Formosa, 2017 e 2018 |
| [PM-GO](https://dspace.pm.go.gov.br/server/api/core/bitstreams/fdca6dda-50d4-4771-a27a-4d961ef18946/content) | Águas Lindas: homicídio, estupro, latrocínio e roubo |
| [PM-GO](https://dspace.pm.go.gov.br/server/api/core/bitstreams/0a012ecf-7f34-46f7-9117-efdc40910658/content) | Itumbiara: homicídio, tráfico e roubo de carga, 2015 a 2017 |
| [PM-GO](https://dspace.pm.go.gov.br/bitstreams/4f0818e1-f617-4907-a7ed-0e3a6d81430f/download) | Jataí: furtos de janeiro a outubro de 2023 |
| [PM-GO](https://dspace.pm.go.gov.br/server/api/core/bitstreams/428041bd-d0d3-49dc-8133-aad072335cfa/content) | Quirinópolis: homicídio, 2013 a 2017 |
| [PM-GO](https://dspace.pm.go.gov.br/bitstreams/f2864266-6298-422c-8a20-0da7cb9b25eb/download) | Aparecida de Goiânia: roubo em 7 anos, até 2023 |
| [UFG](https://dialnet.unirioja.es/descarga/articulo/10104864.pdf) | furto e roubo rural por região, 2017 e 2018 |

</details>
<details>
<summary><b>Maranhão</b> (13)</summary>

| Fonte | Dados |
| --- | --- |
| [SSP-MA](https://www.ssp.ma.gov.br/estatisticas/estatisticas-grande-sao-luis/) | estatísticas da Grande São Luís (sem roubo por local) |
| [IMESC](https://dataimesc.imesc.ma.gov.br/series/786/show) | taxa de mortes violentas por município, 2015 a 2021 |
| [IMESC](https://dataimesc.imesc.ma.gov.br/series/4/find) | séries por município de homicídio, latrocínio e lesão seguida de morte |
| [MP-MA](https://www.mpma.mp.br/painel-bi-crimes-violentos-letais-intencionais/) | mortes violentas, 2015 a 2026 |
| [MP-MA](https://www.mpma.mp.br/painel-bi-homicidios-dolosos-no-estado-do-maranhao/) | homicídio e feminicídio por município |
| [Prefeitura de São Luís/DIIE](https://diieseplan.saoluis.ma.gov.br/wp-content/uploads/2019/09/Tabelas-Nota-Viol%C3%AAncia.xlsx) | mortes violentas por bairro, 2014 a 2019 |
| [UEMA/PM](https://ead.pm.ma.gov.br/pluginfile.php/12007/mod_resource/content/0/03.%20BRUNO%20JOS%C3%89%20MENDES%20AZEVEDO.pdf) | mortes violentas por bairro da Ilha de São Luís, 1º semestre de 2023 |
| [UFMA/PM](https://ead.pm.ma.gov.br/pluginfile.php/11566/mod_resource/content/7/31.%20SUZANNE%20DEYNA%20RIBEIRO%20NASCIMENTO.pdf) | homicídio e ocorrências na região de Chapadinha, 2020 a 2022 |
| [UEMA/PM](https://ead.pm.ma.gov.br/pluginfile.php/11742/mod_resource/content/8/05.%20KARLA%20ALESSANDRA%20RIBEIRO%20NUNES.pdf) | homicídio e roubo no Polo Coroadinho, São Luís, 2015 a 2019 |
| [UEMA/PM](https://ead.pm.ma.gov.br/pluginfile.php/11631/mod_resource/content/3/23.%20JONATAS%20DOS%20SANTOS%20RIBEIRO.pdf) | mortes violentas no São Raimundo e vizinhos, São Luís, 2015 a 2019 |
| [Crime Brasil](https://crimebrasil.com.br/cidade/ma/sao-luis) | furto, roubo e outros, 217 municípios e bairros, 2025 |
| [Crime Brasil](https://crimebrasil.com.br/estado/maranhao) | página do estado com a lista de cidades |
| [UEMA/PM](https://ead.pm.ma.gov.br/pluginfile.php/11629/mod_resource/content/4/21.%20IURY%20JESUS%20MARTINS%20RODRIGUES.pdf) | crimes mais comuns na Cidade Olímpica, São Luís, 2018 e 2019 |

</details>
<details>
<summary><b>Mato Grosso</b> (17)</summary>

| Fonte | Dados |
| --- | --- |
| [SESP-MT](https://geoportal.sesp.mt.gov.br/geo/apps/dashboards/86d96485937e48a1b5661bbe76b655c4) | painel de roubos e furtos de 2024 **em uso** |
| [SESP-MT](https://geoportal.sesp.mt.gov.br/geoserver/rest/services/Hosted/roubos_furtos_2024/FeatureServer) | base de roubos e furtos de 2024 **em uso** |
| [SESP-MT](https://www.sesp.mt.gov.br/estatisticas-mt) | estatísticas (sem roubo por local) |
| [SESP-MT](https://dadosabertos.mt.gov.br/dataset/registros-de-ocorrencias-mulheres-mt) | ocorrências com vítimas mulheres desde 2019 **em uso** |
| [SESP-MT](https://app.powerbi.com/view?r=eyJrIjoiNTVmNTQ4MDItMjYxMy00MmEyLTllMDktNmRkNjk5NDBmZDljIiwidCI6IjY1OWNlMmI4LTA3MTQtNDE5OC04YzM4LWRjOWI2MGFhYmI1NyJ9) | ocorrências com vítimas mulheres, 2019 a 2026, com feminicídio por bairro **em uso** |
| [SESP-MT](https://geoportal.sesp.mt.gov.br/geoserver/rest/services/Hosted/roubo_furto_veiculos/FeatureServer) | roubo e furto de veículo por bairro, 2024 **em uso** |
| [SESP-MT](https://geoportal.sesp.mt.gov.br/geoserver/rest/services/Hosted/CVLI2024/FeatureServer) | mortes violentas por bairro, 2024 **em uso** |
| [SESP-MT](https://geoportal.sesp.mt.gov.br/geoserver/rest/services/Hosted/morte_transito_2024/FeatureServer) | mortes no trânsito por bairro, 2024 **em uso** |
| [SESP-MT](https://www.pjc.mt.gov.br/documents/d/sesp/anuario-mulher-mt-2025_29-05_final-pdf) | violência contra a mulher por município em 2025 |
| [SESP-MT](https://www.pjc.mt.gov.br/documents/d/sesp/sespcap2024114698-1-pdf) | violência contra a mulher por município em 2023 |
| [SESP-MT](https://www.indea.mt.gov.br/documents/d/sesp/anuario-sesp-2025-mt_01-06_final_retificado-pdf) | Anuário 2025 com 137 municípios citados |
| [SESP-MT](https://www.ager.mt.gov.br/documents/4713378/42350511/Anu%C3%A1rio+da+Secretaria+de+Estado+de+Seguran%C3%A7a+P%C3%BAblica+de+Mato+Grosso+-+2022.pdf/fdfee1e1-fcc7-eafe-431b-5bc8c73451e4?t=1687812555027) | Anuário 2022, mortes violentas com série desde 2006 |
| [MP-MT](https://caliandra.mpmt.mp.br/dashboard) | feminicídio por município, 2019 a 2026 |
| [MP-MT](https://caliandra.mpmt.mp.br/dashboard-violencia-domestica) | violência doméstica |
| [Polícia Civil](https://www.pjc.mt.gov.br/documents/d/pjc/relat-feminicidios-2025-v-1-1-final-pdf) | feminicídio por município em 2025 |
| [Polícia Civil](https://www.pjc.mt.gov.br/documents/d/pjc/feminicidios-2024-finalizado-17-02-2025-pdf) | feminicídio por município em 2024 |
| [UFMT](https://periodicoscientificos.ufmt.br/ojs/index.php/eng/article/download/7599/5210/0) | ameaça, lesão, homicídio e roubo em 56 municípios, 2015 |

</details>
<details>
<summary><b>Mato Grosso do Sul</b> (7)</summary>

| Fonte | Dados |
| --- | --- |
| [SEJUSP-MS](https://www.dados.ms.gov.br/datastore/dump/veiculos-roubo-sejusp) | roubos de veículo **em uso** |
| [SEJUSP-MS](https://estatistica.sigo.ms.gov.br/) | crimes por município, região e mês |
| [SEJUSP-MS](https://www.dados.ms.gov.br/dataset/?tags=sejusp&organization=organizacao) | 8 conjuntos (ocorrências, mortes, veículos, armas) **em uso** |
| [MP-MS](https://feminicidio.mpms.mp.br/) | feminicídio por município e por bairro de Campo Grande, 2015 a 2026 **em uso** |
| [SEJUSP-MS](http://monitorviolenciacontramulher.sejusp.ms.gov.br/) | violência doméstica, feminicídio e estupro por município |
| [UFMS](https://observatoriodacidadania.ufms.br/evidencia-da-violencia-contra-as-mulheres/) | violência doméstica, estupro e feminicídio nos 79 municípios, 2015 a 2025 |
| [Governo de MS](https://www.naosecale.ms.gov.br/wp-content/uploads/2022/06/Mapa-do-Feminicidio-2022-Entrega-Final-1.pdf) | feminicídio por município, 2015 a 2021 |

</details>
<details>
<summary><b>Minas Gerais</b> (14)</summary>

| Fonte | Dados |
| --- | --- |
| [SEJUSP-MG](https://github.com/Observatorio-de-Seguranca-Publica/dados_abertos_sosp/releases/tag/v2026.10) | dados abertos **em uso** |
| [SEJUSP-MG](https://github.com/Observatorio-de-Seguranca-Publica/dados_abertos_sosp/releases/download/v2026.10/Crimes.Violentos.-.Jan.2012.a.Dez.2021.csv) | crimes violentos de 2012 a 2021 **em uso** |
| [SEJUSP-MG](https://github.com/Observatorio-de-Seguranca-Publica/dados_abertos_sosp/releases/download/v2026.10/Crimes.Violentos.-.Jan.2022.a.Nov.2026.csv) | crimes violentos de 2022 a 2026 **em uso** |
| [SEJUSP-MG](https://github.com/Observatorio-de-Seguranca-Publica/dados_abertos_sosp/releases/download/v2026.10/Alvo.-.Roubo.Consumado.-.Jan.2015.a.Nov.2026.csv) | alvos de roubo de 2015 a 2026 |
| [SEJUSP-MG](https://github.com/Observatorio-de-Seguranca-Publica/dados_abertos_sosp/releases/download/v2026.10/Veiculos.-.Roubo.-.Jan.2015.a.Nov.2026.csv) | veículos roubados de 2015 a 2026 **em uso** |
| [SEJUSP-MG](https://dados.mg.gov.br/dataset/crimes-violentos) | crimes violentos por município e mês desde 2012 |
| [SEJUSP-MG](https://dados.mg.gov.br/dataset/sejusp_furto_consumado) | furto por município **em uso** |
| [Polícia Civil](https://www.dados.mg.gov.br/dataset/violencia-contra-mulher) | violência doméstica e feminicídio por município, 2018 a 2023 e atualizações |
| [Mendeley Data](https://data.mendeley.com/datasets/8pzdb7kfgt) | 15 crimes violentos por município e mês, 2019 a 2026 |
| [Prefeitura de BH](https://prefeitura.pbh.gov.br/guarda-municipal/estatisticas-de-ocorrencias) | ocorrências da Guarda, 2016 a 2026 |
| [Prefeitura de Juiz de Fora](https://www.pjf.mg.gov.br/secretarias/sesuc/arquivos/MONITOR-06-2026.pdf) | crimes violentos e roubo de veículo, 2025 e 2026 |
| [UFMG](https://repositorio.ufmg.br/bitstreams/9456acca-38b8-4487-93f7-46dc73a42f0b/download) | homicídio em bairros da Regional Leste de BH, 2010 a 2014 |
| [UFMG/CRISP](https://repositorio.ufmg.br/server/api/core/bitstreams/cc63291a-fea8-46a7-abce-37d02caee2f4/content) | homicídio por bairro de BH, 1998 a 2006 |
| [UFU](https://repositorio.ufu.br/bitstream/123456789/16046/1/Oracilda.pdf) | homicídio por bairro de Uberlândia, 2000 a 2006 |

</details>
<details>
<summary><b>Pará</b> (8)</summary>

| Fonte | Dados |
| --- | --- |
| [SEGUP-PA / SIAC](https://codec.segup.pa.gov.br/) | sistema CODEC **em uso** |
| [SEGUP-PA](https://sistemas.segup.pa.gov.br/transparencia/) | crimes por município e bairro, com filtros |
| [SEGUP-PA](https://sistemas.segup.pa.gov.br/transparencia/belem-homicidios/) | homicídio por bairro de Belém e por mês |
| [FAPESPA](https://www.fapespa.pa.gov.br/sistemas/anuario2024/tabelas/social/5.6-seguranca/tab-5.6.4-taxa-do-crime-de-homicidio-segup-por-100.000-habitantes-2019-a-2023.htm) | taxa de homicídio por município, 2019 a 2023 |
| [Estudo](https://zenodo.org/records/15021435) | mortes violentas nos 71 bairros de Belém, 2017 a 2019 |
| [UFPA](https://www.ppgsp.propesp.ufpa.br/ARQUIVOS/teses_e_dissertacoes/dissertacoes/2019/201913%20-%20REGATEIRO.pdf) | furto, roubo e homicídio, 144 municípios e bairros de Belém, 2016 a 2018 |
| [UFPA](https://ppgsp.propesp.ufpa.br/ARQUIVOS/teses_e_dissertacoes/dissertacoes/2013/201308%20-%20CAVALCANTE.pdf) | roubo por bairro de Belém, 2011 a 2013 |
| [UFPA](https://www.ppgsp.propesp.ufpa.br/ARQUIVOS/teses_e_dissertacoes/dissertacoes/2019/201919%20-%20SILVA.pdf) | homicídio por bairro de Belém, 2012 a 2019 |

</details>
<details>
<summary><b>Paraíba</b> (22)</summary>

| Fonte | Dados |
| --- | --- |
| [SESDS-PB](http://paraiba-portal-backend.plone.rke.codataprd.pb.gov.br/portal_paraiba/diretas/secretaria-da-seguranca-e-defesa-social/arquivos/anuario_sesds_2024_e_anuario_transito_2024_compilados.pdf) | Anuário 2024 **em uso** |
| [SESDS-PB](https://paraiba.pb.gov.br/diretas/secretaria-da-seguranca-e-defesa-social/indicadores-criminais) | indicadores criminais (sem roubo por local) |
| [SESDS-PB](https://qa.site-padrao.portais.rke.codatahml.pb.gov.br/documents/418/Anuario_2025_digital_completo_final.pdf) | Anuário 2025 |
| [IDEME](https://web.archive.org/web/20180917141512/http://ideme.pb.gov.br/servicos/anuarios-online/ano-base-2010/anuario_2010.pdf) | ocorrências da PM em 10 cidades, 2009 e 2010 |
| [UFPB](https://repositorio.ufpb.br/jspui/bitstream/123456789/22705/1/OtonielRodriguesDosAnjosJunior_Tese.pdf) | roubo e furto de veículo, João Pessoa e bairros, 2017 a 2019 |
| [SESDS-PB](https://datawrapper.dwcdn.net/msiWI/43/dataset.csv) | mortes violentas, 223 municípios, 2010 a 2023 **em uso** |
| [SESDS-PB](https://datawrapper.dwcdn.net/mq70E/9/dataset.csv) | mortes violentas por município, parcial de 2025 |
| [SESDS-PB](https://datawrapper.dwcdn.net/k1gbx/3/dataset.csv) | feminicídio por município |
| [Unicap](https://periodicos.unicap.br/dpc/article/download/3365/3027/13451) | mapa de roubo nos 223 municípios em 2022, por faixa |
| [SESDS-PB](https://web.archive.org/web/20200603195729/https://paraiba.pb.gov.br/diretas/secretaria-da-seguranca-e-defesa-social/arquivos/Anuario_Seguranca_Publica_2019_.pdf) | crimes contra o patrimônio em 15 cidades, 2019 |
| [UFPB](https://repositorio.ufpb.br/jspui/bitstream/tede/7264/1/arquivototal.pdf) | roubo e furto por tipo em João Pessoa, 2000 a 2009 |
| [SESDS-PB](https://sites.google.com/view/anuariosesds/in%C3%ADcio) | anuários de vários anos |
| [Observatório PB](https://mulherespb.vercel.app/) | violência contra a mulher, 2020 a 2026 |
| [UFPB](https://repositorio.ufpb.br/jspui/bitstream/123456789/16029/1/PMS09102019.pdf) | mortes violentas por bairro de João Pessoa, 2015 a 2018 |
| [UFPB](https://repositorio.ufpb.br/jspui/bitstream/123456789/657/1/FSRD06082014.pdf) | mortes violentas por cidade da região metropolitana e bairro de João Pessoa **em uso** |
| [G1](https://g1.globo.com/pb/paraiba/noticia/2015/05/estudo-faz-mapeamento-dos-homicidios-em-campina-grande.html) | mortes violentas por bairro de Campina Grande em 2014 |
| [TCE-PB](https://tce.pb.gov.br/wp-content/uploads/2024/12/PCA2024INDICADORES-1.pdf) | taxa de homicídio de 4 cidades, 2022 e 2023 |
| [G1 via LAI](https://g1.globo.com/pb/paraiba/noticia/2024/02/28/mais-de-450-roubos-e-furtos-de-veiculos-sao-registrados-por-mes-na-paraiba.ghtml) | roubo e furto de veículo em 6 cidades, 2023 |
| [UFPB](https://periodicos.ufpb.br/index.php/tpa/article/view/50891/31372) | roubo e furto de veículo por bairro de João Pessoa e 3 cidades |
| [UFPB](https://repositorio.ufpb.br/jspui/bitstream/tede/8118/2/arquivo%20total.pdf) | homicídio nos municípios da Paraíba, 2011 a 2013, com dado da SESDS |
| [G1 com relatório da SEDS](https://g1.globo.com/pb/paraiba/noticia/2014/06/centro-e-bairro-com-mais-assaltos-em-2014-em-campina-grande-diz-seds.html) | assaltos por bairro de Campina Grande, jan a abr/2014 |
| [Jornal da Paraíba](https://jornaldaparaiba.com.br/cotidiano/vidaurbana/joao-pessoa-soma-22-mil-assaltos) | assaltos em bairros de João Pessoa, jan a abr |

</details>
<details>
<summary><b>Paraná</b> (7)</summary>

| Fonte | Dados |
| --- | --- |
| [Guarda Municipal de Curitiba](http://dadosabertos.c3sl.ufpr.br/curitiba/Sigesguarda/) | SiGesGuarda **em uso** |
| [SESP-PR](https://bi2.pr.gov.br/single/?appid=7b305a9c-4a32-4746-8af5-d3f93270b4e5&sheet=273198fc-73f7-4347-aeb4-57f2d9966375) | painel de estatísticas **em uso** |
| [SESP-PR](https://www.seguranca.pr.gov.br/CAPE/Estatisticas) | relatórios estatísticos criminais |
| [TCE-PR](https://www.tce.pr.gov.br/noticias/painel-revela-estrutura-e-investimentos-dos-municipios-do-parana-na-seguranca-publica.htm) | violência doméstica, furto, roubo, drogas e armas, 399 municípios, desde 2020 **em uso** |
| [Polícia Civil](https://www.policiacivil.pr.gov.br/sites/default/arquivos_restritos/files/documento/2022-05/ravmm_2019-2021_-_relata3rio_anual_da_violencia_contra_meninas_e_mulheres_no_parana.pdf) | feminicídio por município, 2019 a 2021 |
| [Prefeitura de Curitiba](https://dadosabertos.curitiba.pr.gov.br/conjuntodado/detalhe?chave=b16ead9d-835e-41e8-a4d7-dcc4f2b4b627) | ocorrências da Guarda por bairro e rua |
| [Projeto independente](https://mapadocrimecuritiba.com/) | ocorrências por bairro e rua de Curitiba |

</details>
<details>
<summary><b>Pernambuco</b> (7)</summary>

| Fonte | Dados |
| --- | --- |
| [SDS-PE](https://www.sds.pe.gov.br/estatisticas/indicadores-criminais/crimes-contra-o-patrimonio) | crimes contra o patrimônio **em uso** |
| ArcGIS de conta pessoal (sem link) | roubos no Recife, jan a jul/2022, origem não confirmada **em uso** |
| [SDS-PE](https://www.sds.pe.gov.br/estatisticas) | mortes, roubo, furto, estupro e violência doméstica por município **em uso** |
| [Condepe/Fidem](https://cf.pe.gov.br/observatorio/fontes/sds_mvi) | mortes violentas por município e ano |
| [Vigilância Recife](https://gabriellearruda.github.io/documentacao-paineis-recife/) | violência doméstica e sexual por bairro, 2016 a 2025 |
| [Prefeitura do Recife](https://dados.recife.pe.gov.br/lv/datastore/dump/0cfca7c3-cded-4cac-8f0a-9b9c00190569?bom=True) | pedidos de informação sobre violência contra a mulher, sem número de crime |
| [TCE-PE](https://www.tce.pe.gov.br/internet/docs/relatoriocontasgoverno/7376/13-0264315relatorio.pdf) | mortes violentas nas cidades com mais vítimas, 2010 a 2020 |

</details>
<details>
<summary><b>Piauí</b> (11)</summary>

| Fonte | Dados |
| --- | --- |
| [SSP-PI](https://www.ssp.pi.gov.br/datassp/estatisticas-criminais/) | estatísticas criminais **em uso** |
| [SSP-PI](https://dashboards.dados.ssp.pi.gov.br/policia) | painel Roubos e Furtos (sem roubo por local) |
| [SSP-PI](https://dashboards.dados.ssp.pi.gov.br/cvli) | mortes violentas com filtro e tabela por município |
| [SSP-PI](https://www.pi.gov.br/wp-content/uploads/2026/01/RELATORIO-ANUAL-2025-DADOS-SEGURANCA_.pdf) | mortes e roubo no estado, Teresina e Parnaíba, 2022 a 2025 |
| [SEMPI](https://portal.pi.gov.br/sempi/wp-content/uploads/sites/23/2025/12/Dados-do-Observatorio-da-Mulher-Piauiense.pdf) | feminicídio por município, jan a nov/2025 |
| [Governo do PI](https://dados.pi.gov.br/observatorio/mulheres/) | feminicídio com seletor de município, 2023 e 2024 |
| [Governo do PI](https://dados.pi.gov.br/category/seguranca/) | mortes violentas e roubo de veículo |
| [Crime Brasil](https://crimebrasil.com.br/cidade/pi/teresina) | furto, roubo e outros, 224 cidades e bairros, 2025 e 2026 |
| [Crime Brasil](https://crimebrasil.com.br/estado/piaui) | página do estado com a lista de cidades |
| [SSP-PI](https://lookerstudio.google.com/embed/reporting/e641689d-a4c0-4412-8575-411e6fa8d495/page/dPmCF) | violência contra a mulher na capital, no interior e no estado, 2022 a 2025 |
| [SSP-PI](https://www.ssp.pi.gov.br/wp-content/uploads/2025/07/Plano-Estadual-de-Seguranca-Publica-e-Defesa-Social.pdf) | plano estadual com mapas de roubo e furto por território, 2022 e 2023 |

</details>
<details>
<summary><b>Rio de Janeiro</b> (9)</summary>

| Fonte | Dados |
| --- | --- |
| [ISP-RJ](https://www.ispdados.rj.gov.br/Arquivos/BaseDPEvolucaoMensalCisp.csv) | séries por delegacia **em uso** |
| [ISP-RJ](https://www.ispdados.rj.gov.br/Arquivos/ArmasApreendidasEvolucaoCisp.csv) | armas apreendidas por delegacia, 2007 a 2026 **em uso** |
| [ISP-RJ](https://www.ispdados.rj.gov.br/Arquivos/BaseMunicipioMensal.csv) | séries por município **em uso** |
| [ISP-RJ](https://www.ispdados.rj.gov.br/estatistica.html) | todas as bases |
| [ISP-RJ](https://ispconecta.rj.gov.br/microdados/) | microdados |
| [ISP](https://ispconecta.rj.gov.br/ispmulher/) | violência contra a mulher com mapa e série |
| [ISP](https://www.rj.gov.br/isp/mulher) | Dossiê Mulher, 2018 a 2025 |
| [Secretaria da Mulher](https://www.observatoriofeminicidiorj.com.br/dados) | violência contra a mulher por município e feminicídio por bairro **em uso** |
| [GENI/UFF](https://geni.uff.br/relatorios/) | relatórios sobre operações e grupos armados |

</details>
<details>
<summary><b>Rio Grande do Norte</b> (10)</summary>

| Fonte | Dados |
| --- | --- |
| [SESED-RN / COINE](https://www.seguranca.rn.gov.br/postagem/coine/) | página geral **em uso** |
| [SESED-RN / COINE](https://app.powerbi.com/view?r=eyJrIjoiZWIxOTU0NzUtMjI3Ni00NDQ0LWFlZTYtYTRlMjhkNWFhM2MwIiwidCI6IjE2MWJjZmM5LTU2YjItNDRlOC1iM2VjLTE3ZjA3YzQyMmY3NCJ9) | painel **em uso** |
| [Controladoria-RN](https://poli.control.rn.gov.br/monitoramento/seguranca/) | mortes violentas por município, 2017 a 2025 |
| [SESED-RN](http://www.adcon.rn.gov.br/ACERVO/SESED_RN/DOC/DOC000000000250596.PDF) | ofício com mortes, roubo e feminicídio em 71 municípios, 2020 e 2021 |
| [Polícia Civil](https://www.policiacivil.rn.gov.br/postagem/dados-estatisticos/) | relatório de ocorrências de jan a ago/2025 |
| [UFRN](https://repositorio.ufrn.br/items/f809451c-bc6b-4e02-ac05-620fac59541f) | mortes violentas por bairro de Natal, 2011 a 2021 |
| [UFRN](https://repositorio.ufrn.br/items/bf99de3f-6903-4268-8d9a-2a0036e3fa4b) | roubo e mortes por setor censitário de Natal, 2022 a 2024 |
| [UFRN](https://repositorio.ufrn.br/items/5ecfdac3-f089-42f6-a34e-8394b2f6a9f4) | homicídio e roubo e furto de veículo por bairro de Natal, 2012 a 2018 |
| [UFRN](https://repositorio.ufrn.br/bitstreams/795cf308-aca9-4513-8a49-59cae025cb7a/download) | mortes violentas em Natal, 2019 e 2020 |
| [UFJF](https://repositorio.ufjf.br/items/21c40416-9626-4a2a-8620-b57f9eabaaff) | mortes violentas no RN, 2015 a 2025, análise espacial |

</details>
<details>
<summary><b>Rio Grande do Sul</b> (6)</summary>

| Fonte | Dados |
| --- | --- |
| [SSP-RS](https://www.ssp.rs.gov.br/dados-abertos) | dados abertos **em uso** |
| [SSP-RS](https://www.ssp.rs.gov.br/indicadores-criminais) | indicadores por município desde 2002 **em uso** |
| [SSP-RS](https://dados.rs.gov.br/dataset/indicadores-criminais-2021) | indicadores por município, um arquivo por mês |
| [Câmara de Porto Alegre](https://prefeitura.poa.br/sites/default/files/usu_img/observapoa/Livros/mapa_da_seguranca.pdf) | homicídio, estupro, roubo de veículo e tráfico por bairro, 2013 e 2014 |
| [MP-RS](http://mprs.mp.br/mapa_social/) | violência geral e contra a mulher por município |
| [GZH](https://gauchazh.clicrbs.com.br/especiais/mapa-assaltos-pedestres-poa-2025/index.html) | assaltos a pedestres por bairro de Porto Alegre em 2025 |

</details>
<details>
<summary><b>Rondônia</b> (8)</summary>

| Fonte | Dados |
| --- | --- |
| [SESDEC-RO](https://observatorio.sepog.ro.gov.br/segurancapublica/indicadores) | observatório **em uso** |
| [SESDEC-RO](https://app.powerbi.com/view?r=eyJrIjoiYmZlYjVmZWYtMjE5YS00MjMxLTk0NmMtNWQ3MGU1ZTUzMGE4IiwidCI6ImMyYjg1OWJiLTZjMzItNDRhYS05NmM1LWI0MTA2OWQ5MDI3NSJ9) | análise criminal: furto, roubo, ameaça, lesão, violência doméstica por bairro, 2015 a 2019 **em uso** |
| [SESDEC-RO](https://app.powerbi.com/view?r=eyJrIjoiZGVhOWM5Y2MtNmUxZC00OGFjLWFkMzktYTgzMjc4NTI2YmQ4IiwidCI6ImZkZTI3MjRlLWFmYmQtNDdiNy1iMmRiLTY4OWNmOWJiZmZhZSJ9) | os mesmos crimes por bairro, 2020 **em uso** |
| [SESDEC-RO](https://observatorio.sepog.ro.gov.br/segurancapublica/indicadoresviolenciadomestica) | violência doméstica por município, exporta Excel |
| [SESDEC-RO](https://observatorio.sepog.ro.gov.br/sesdec/indicadores) | homicídio, feminicídio e latrocínio por município |
| [SESDEC-RO](https://observatorio.sepog.ro.gov.br/sesdec/comparativo) | compara dois períodos por município e crime |
| [Biblioteca do MJ](https://bibliotecadigital.mj.gov.br/bitstream/1/4654/1/Distribui%C3%A7%C3%A3o%20Espacial%20dos%20Crimes%20Violentos%20Contra%20o%20Patrim%C3%B4nio%20no%20Munic%C3%ADpio%20de%20Porto%20Velho.pdf) | crimes contra o patrimônio em Porto Velho |
| [MP-RO](https://mapadaviolenciadomestica-publico.mpro.mp.br/) | violência doméstica registrada pela PM, por bairro, 2021 a 2026 **em uso** |

</details>
<details>
<summary><b>Roraima</b> (12)</summary>

| Fonte | Dados |
| --- | --- |
| [Polícia Civil / NEAC](https://policiacivil.rr.gov.br/estatisticas/) | todas as planilhas **em uso** |
| [Polícia Civil / NEAC](https://policiacivil.rr.gov.br/download/?wpdmdl=7319) | roubos e furtos de celulares **em uso** |
| [Polícia Civil / NEAC](https://policiacivil.rr.gov.br/download/?wpdmdl=7320) | roubos e furtos de veículos **em uso** |
| [Polícia Civil / NEAC](https://policiacivil.rr.gov.br/download/?wpdmdl=7321) | mortes violentas por bairro **em uso** |
| [SEPLAN-RR](https://seplan.rr.gov.br/wp-content/uploads/2023/11/Informativo-009-2023-SEGURANCA-PUBLICA.pdf) | informativo de segurança de 2023 |
| [Polícia Civil](https://policiacivil.rr.gov.br/download/?wpdmdl=7385) | crimes contra mulheres por bairro e hora, 2019 a 2025 |
| [Polícia Civil](https://policiacivil.rr.gov.br/download/?wpdmdl=7318) | 30.645 estelionatos com município, bairro e data, 2019 a 2025 |
| [Polícia Civil](https://policiacivil.rr.gov.br/download/?wpdmdl=7316) | 3.157 ocorrências de tráfico com bairro e data, 2019 a 2025 |
| [Polícia Civil](https://policiacivil.rr.gov.br/download/?wpdmdl=7314) | armas apreendidas com município e bairro, 2019 a 2025 |
| [Polícia Civil](https://policiacivil.rr.gov.br/download/?wpdmdl=7315) | mandados cumpridos por município, 2019 a 2025 |
| [Boletim de Conjuntura](https://revista.ioles.com.br/boca/index.php/revista/article/view/1639) | homicídio, roubo, furto e tráfico por bairro de Boa Vista, 2019 a 2021 |
| [Ipea](https://repositorio.ipea.gov.br/bitstreams/708e62a2-5af5-476c-ad35-04cafaaeda02/download) | dinâmica da violência em Roraima, homicídio por município |

</details>
<details>
<summary><b>Santa Catarina</b> (10)</summary>

| Fonte | Dados |
| --- | --- |
| [SSP-SC](https://ssp.sc.gov.br/segurancaemnumeros/) | Segurança em Números (sem roubo por local) |
| [SSP-SC](https://ssp.sc.gov.br/wp-content/uploads/2026/12/11-novembro.pdf) | homicídio por município até nov/2026 (289 cidades citadas) |
| [MP-SC](https://www.mpsc.mp.br/mapa-feminicidio) | feminicídio por município, 2020 a 2024 |
| [Observatório da Violência contra a Mulher](https://painelovmsc.streamlit.app/) | violência doméstica por tipo e município, 2020 a 2026 **em uso** |
| [Assembleia de SC](https://ovm.alesc.sc.gov.br/noticias/ovm-sc-lanca-nova-versao-do-painel-interativo-de-dados-sobre-violencia-contra-a-mulher-em-santa-catarina/) | página do painel do Observatório, com filtro de município e período |
| [UFSC](https://repositorio.ufsc.br/handle/123456789/172594) | roubo 2011 a 2016 e furto 2013 a 2016 por bairro de Florianópolis |
| [Dados de Riscos](https://app.powerbi.com/view?r=eyJrIjoiZGM0MmY4OWItY2UzMy00OGQ4LWI3YmQtMjkyZjg1NTIyY2FkIiwidCI6Ijg1Y2VkOWFlLTRkZTctNGMwMC05NmRkLTEzYjgwYTcwMWM3OCJ9) | 4.229 roubos a comércio com filtro de município e rua, 2020 a 2024 |
| [Crime Brasil](https://crimebrasil.com.br/cidade/sc/florianopolis) | furto de veículo, homicídio e lesão, 295 cidades e bairros, 2025 e 2026 |
| [Crime Brasil](https://crimebrasil.com.br/estado/santa-catarina) | página do estado com a lista de cidades |
| [NSC Total via LAI](https://www.nsctotal.com.br/cotidiano/bairros-turisticos-sao-os-mais-perigosos-de-florianopolis-veja-lista) | ocorrências por bairro de Florianópolis, jan a jul/2025 |

</details>
<details>
<summary><b>São Paulo</b> (12)</summary>

| Fonte | Dados |
| --- | --- |
| [SSP-SP](https://www.ssp.sp.gov.br/estatistica/consultas) | consultas **em uso** |
| [SSP-SP](https://www.ssp.sp.gov.br/assets/estatistica/transparencia/spDados/SPDadosCriminais_2022.xlsx) | dados criminais de 2022 **em uso** |
| [SSP-SP](https://www.ssp.sp.gov.br/assets/estatistica/transparencia/spDados/SPDadosCriminais_2023.xlsx) | dados criminais de 2023 **em uso** |
| [SSP-SP](https://www.ssp.sp.gov.br/assets/estatistica/transparencia/spDados/SPDadosCriminais_2024.xlsx) | dados criminais de 2024 **em uso** |
| [SSP-SP](https://www.ssp.sp.gov.br/assets/estatistica/transparencia/spDados/SPDadosCriminais_2025.xlsx) | dados criminais de 2025 **em uso** |
| [SSP-SP](https://www.ssp.sp.gov.br/assets/estatistica/transparencia/spDados/SPDadosCriminais_2026.xlsx) | dados criminais de 2026 **em uso** |
| [SSP-SP](https://www.ssp.sp.gov.br/assets/estatistica/transparencia/baseDados/celularesSub/CelularesSubtraidos_2024.xlsx) | celulares subtraídos em 2024 |
| [SSP-SP](https://www.ssp.sp.gov.br/assets/estatistica/transparencia/baseDados/celularesSub/CelularesSubtraidos_2025.xlsx) | celulares subtraídos em 2025 |
| [SSP-SP](https://www.ssp.sp.gov.br/assets/estatistica/transparencia/baseDados/celularesSub/CelularesSubtraidos_2026.xlsx) | celulares subtraídos em 2026 |
| [SSP-SP](https://www.ssp.sp.gov.br/estatistica/dados-mensais) | ocorrências por mês, município e delegacia **em uso** |
| [SSP-SP](https://dadosabertos.sp.gov.br/dataset/dados-seguranca-publica) | portal de dados abertos |
| [Prefeitura de São Paulo](https://dados-abertos-observasampa.prefeitura.sp.gov.br/seguranca-e-violencia) | homicídio, roubo, furto e estupro por distrito e subprefeitura |

</details>
<details>
<summary><b>Sergipe</b> (18)</summary>

| Fonte | Dados |
| --- | --- |
| [SSP-SE](https://www.arcgis.com/home/item.html?id=446545c4cf444fe7b4c44767ce451087) | mapa 1 no ArcGIS **em uso** |
| [SSP-SE](https://www.arcgis.com/home/item.html?id=d672129528f74c6abb586eb161fe803a) | mapa 2 no ArcGIS **em uso** |
| [SSP-SE](https://www.arcgis.com/home/item.html?id=6258abfad2824bca8e0f66491abd6c73) | mapa 3 no ArcGIS **em uso** |
| [SSP-SE](https://www.arcgis.com/home/item.html?id=9bb341058ec6439380300ae1755f5e05) | mapa 4 no ArcGIS **em uso** |
| [SSP-SE](https://www.ssp.se.gov.br/Transparencias/171) | página de transparência com os arquivos por crime e ano **em uso** |
| [SSP-SE](https://ssp.se.gov.br/Transparencia/279) | cada morte violenta de 2025, com bairro e data **em uso** |
| [SSP-SE](https://ssp.se.gov.br/Transparencia/281) | a mesma lista de janeiro a novembro de 2026 **em uso** |
| [SSP-SE](https://www.se.gov.br/servicos/546) | Mapa da Mulher Sergipana: crimes com vítima mulher por bairro, 2017 a 2026 **em uso** |
| [SSP-SE](https://ssp.se.gov.br/Transparencia/278) | mortes por causa indeterminada de 2025 com município e bairro |
| [SSP-SE](https://ssp.se.gov.br/Transparencia/280) | mortes por causa indeterminada de jan a nov/2026 com município e bairro |
| [SSP-SE](https://ssp.se.gov.br/Transparencia/282) | mortes violentas, cidades com mais casos, 2020 a 2024 |
| [SSP-SE](https://ssp.se.gov.br/MidiasTransparencia/Download?idMidia=1471) | exemplo da lista: maio de 2025 com município e bairro |
| [UFS/GeoNordeste](https://periodicos.ufs.br/index.php/geonordeste/article/download/2451/2133) | homicídio por bairro de Aracaju, 2004 a 2009 |
| [UFS](https://ri.ufs.br/handle/riufs/9590) | homicídio por bairro de Aracaju |
| [UFS](https://www.ufs.br/conteudo/66551-estudo-analisa-indices-de-criminalidade-durante-eclosao-da-pandemia-em-aracaju) | 4 crimes em Aracaju, mar a jul/2020, homicídio por bairro |
| [Saúde-SE](https://saude.se.gov.br/wp-content/uploads/2026/08/INFOGRAFICO-VIOLENCIA-CONTRA-A-MULHER-EM-SERGIPE-2021-2025-1.pdf) | violência contra a mulher, 2021 a 2025 |
| [Crime Brasil](https://crimebrasil.com.br/cidade/se/aracaju) | furto, roubo e outros por município e bairro, 2025 e 2026 |
| [Crime Brasil](https://crimebrasil.com.br/estado/sergipe) | página do estado com a lista de cidades |

</details>
<details>
<summary><b>Tocantins</b> (8)</summary>

| Fonte | Dados |
| --- | --- |
| [SSP-TO](http://www.to.gov.br/ssp/estatisticas/37s2impwz72k) | incidência criminal **em uso** |
| [SSP-TO](https://app.powerbi.com/view?r=eyJrIjoiMjUxNjViYmMtODkwOS00YTdlLWI3MTktNWRiNWIyZGUzODhmIiwidCI6ImM5ZmEzNDFkLWZjMmYtNGIzYy05OTZmLTFhMDc4YWYxODNkZiJ9) | painel **em uso** |
| [SSP-TO](https://app.powerbi.com/view?r=eyJrIjoiM2RhOGU5OWYtYjU0Yi00N2EwLWE5ZTYtM2U1ZGVmYWI3NmEyIiwidCI6ImM5ZmEzNDFkLWZjMmYtNGIzYy05OTZmLTFhMDc4YWYxODNkZiJ9) | crimes contra mulheres por região, atualizado em 10/12/2026 |
| [Desperte Mulher com dados da SSP](https://despertemulher.org/observatorioviolencia) | crimes contra mulheres nos municípios em 2026 |
| [Secretaria da Mulher](https://www.to.gov.br/secmulher/estatisticas-ssp/79zejuar546d) | painel da SSP por município, RISP e AISP |
| [RBSP](https://revista.forumseguranca.org.br/index.php/rbsp/article/download/1546/748) | roubo e mortes violentas por setor censitário de Palmas, 2018 |
| [UFT](https://repositorio.uft.edu.br/bitstream/11612/7048/1/Guido%20Camilo%20Ribeiro%20-%20Disserta%C3%A7%C3%A3o.pdf) | homicídio em Palmas por área |
| [UFT via Conexão Tocantins](https://conexaoto.com.br/2011/02/21/pesquisa-inedita-traca-o-mapa-da-criminalidade-em-palmas) | crimes por quadra e bairro de Palmas, 2005 a 2009 |

</details>
<details>
<summary><b>Brasil</b> (31)</summary>

| Fonte | Dados |
| --- | --- |
| [Ministério da Justiça](https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/estatistica/dados-nacionais-1) | SINESP VDE **em uso** |
| [Ministério da Justiça](https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/estatistica/download/dnsp-base-de-dados/bancovde-2019.xlsx/@@download/file) | base de 2019 **em uso** |
| [Ministério da Justiça](https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/estatistica/download/dnsp-base-de-dados/bancovde-2020.xlsx/@@download/file) | base de 2020 **em uso** |
| [Ministério da Justiça](https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/estatistica/download/dnsp-base-de-dados/bancovde-2021.xlsx/@@download/file) | base de 2021 **em uso** |
| [Ministério da Justiça](https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/estatistica/download/dnsp-base-de-dados/bancovde-2022.xlsx/@@download/file) | base de 2022 **em uso** |
| [Ministério da Justiça](https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/estatistica/download/dnsp-base-de-dados/bancovde-2023.xlsx/@@download/file) | base de 2023 **em uso** |
| [Ministério da Justiça](https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/estatistica/download/dnsp-base-de-dados/bancovde-2024.xlsx/@@download/file) | base de 2024 **em uso** |
| [Ministério da Justiça](https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/estatistica/download/dnsp-base-de-dados/bancovde-2025.xlsx/@@download/file) | base de 2025 **em uso** |
| [Ministério da Justiça](https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/estatistica/download/dnsp-base-de-dados/bancovde-2026.xlsx/@@download/file) | base de 2026 **em uso** |
| [IBGE](https://www.ibge.gov.br/estatisticas/sociais/populacao/38734-cadastro-nacional-de-enderecos-para-fins-estatisticos.html) | endereços do Censo 2022 (CNEFE) **em uso** |
| [IBGE](https://servicodados.ibge.gov.br/api/docs/localidades) | municípios **em uso** |
| [IBGE](https://servicodados.ibge.gov.br/api/docs/malhas?versao=3) | contornos dos municípios e estados **em uso** |
| [IBGE](https://servicodados.ibge.gov.br/api/docs/agregados?versao=3) | população estimada **em uso** |
| [Ministério da Justiça](https://www.gov.br/mj/pt-br/acesso-a-informacao/dados-abertos/ocorrencias-criminais-sinesp) | ocorrências criminais do SINESP |
| [Ministério da Justiça](https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/estatistica/download/dados-nacionais-de-seguranca-publica-mapa/mapa-da-seguranca-publica-2025.pdf) | Mapa da Segurança Pública 2025 |
| [Ministério da Justiça](https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/estatistica/download/dados-nacionais-de-seguranca-publica-mapa/mapa-da-seguranca-publica-2026.pdf) | Mapa da Segurança Pública 2026 |
| [Fórum Brasileiro de Segurança Pública](https://forumseguranca.org.br/publicacoes/anuario-brasileiro-de-seguranca-publica/) | Anuário |
| [IPEA](https://www.ipea.gov.br/atlasviolencia/) | Atlas da Violência |
| [CNJ](https://datajud-wiki.cnj.jus.br/api-publica/) | DataJud |
| [CNJ](https://comunica.pje.jus.br/) | DJEN |
| [Crime Brasil](https://crimebrasil.com.br/fontes) | índice de fontes |
| [Exa](https://mapa.exa.com.br/) | Mapa de risco |
| [MJ](https://dados.gov.br/dados/conjuntos-dados/sistema-nacional-de-estatisticas-de-seguranca-publica) | SINESP: planilha "Municípios" e base VDE 2015 a 2026 |
| [Base dos Dados](https://basedosdados.org/dataset/7f6f7de2-f4e9-467c-a8c4-a66a6559803d) | SINESP VDE tratado, por município, desde 2015 |
| [DATASUS/SIM](http://tabnet.datasus.gov.br/cgi/deftohtm.exe?sim/cnv/ext10go.def) | mortes por agressão por município e ano (trocar "go" pela sigla da UF) **em uso** |
| [FBSP](https://forumseguranca.org.br/wp-content/uploads/2026/12/cartografias-da-violencia-na-amazonia-ed05.pdf) | mortes violentas por município da Amazônia, 2023 a 2025 |
| [Ipea/FBSP](https://geografia.blog.br/pdf/2025av2025ipea.pdf) | homicídio nas cidades com mais de 100 mil habitantes |
| [CNJ](https://justica-em-numeros.cnj.jus.br/painel-violencia-contra-mulher/) | processos de violência doméstica por município, desde 2020 |
| [SUSEP/AUTOSEG](https://www2.susep.gov.br/menuestatistica/Autoseg/principal.aspx) | roubo e furto de veículo segurado por cidade, 2006 a 2020 |
| [SUSEP/AUTOSEG](https://www2.susep.gov.br/redarq.asp?arq=Autoseg2021A%2ezip) | roubo e furto de veículo segurado por CEP, 2º sem/2020 |
| [Crime Brasil](https://crimebrasil.com.br/fontes/ssp) | lista dos estados com dado da SSP |

</details>

Mapa de fundo: [Mapbox Streets](https://docs.mapbox.com/data/tilesets/reference/mapbox-streets-v8/)

Contorno e moradores dos bairros e quarteirões: [IBGE, Censo 2022](https://www.ibge.gov.br/geociencias/organizacao-do-territorio/malhas-territoriais/26565-malhas-de-setores-censitarios-divisoes-intramunicipais.html)
