# Progresso da coleta

Registro do que foi baixado, do que falhou e por quê. Só contagens por cidade e por bairro entram no repositório; os arquivos brutos ficam fora.

## 22/12/2026: nova tentativa dos downloads que falharam

| Resultado dos 409 links | Links |
| --- | --- |
| Baixou | 155 |
| Baixou a cópia do Internet Archive | 34 |
| Site bloqueia robô (tentativa seguinte mais abaixo) | 122 |
| Fora do ar ou com erro | 58 |
| Página não existe mais | 40 |

As cópias do Internet Archive não trouxeram número novo por cidade ou bairro.

Dos 194 painéis Power BI, 178 abriram. Os outros 16 foram removidos ou pedem login.

## O que entrou em `data/`

| Estado | Dado | Anos | Situação |
| --- | --- | --- | --- |
| MG | Furto (3.972.933), lesão corporal (991.997), furto de veículo (301.628), roubo de veículo (122.438), furto por lugar e homicídio (47.643 vítimas), por bairro | 2012 a 2026; veículo e lugar desde 2015 | entrou |
| SP | Furto e roubo de celular (3.089.017), furto e roubo de veículo (608.826), bicicleta, fios e cabos (295.965), por bairro; morte por intervenção policial (10.349) por cidade | 2013 a 2026 | entrou |
| ES | Furtos e estelionato (282.531), roubos por lugar (145.054), violência doméstica (154.142) e crimes contra a mulher (179.754), por bairro | 2018 a 2026 | entrou |
| RO | Furto, roubo, ameaça, lesão e outros (632.832, com roubo) e violência doméstica da PM (36.068), por bairro | 2015 a 2026 | entrou |
| SE | Crimes com vítima mulher (301.906) e feminicídio, por bairro | 2021 a 2026; feminicídio desde 2017 | entrou |
| AC | Violência doméstica contra a mulher (46.457) e mortes violentas (1.805), por bairro | 2018 a 2026 | entrou |
| MS | Feminicídio (363) e tentativa (669); bairro só em Campo Grande | 2015 a 2026 | entrou |
| RJ | Crimes com vítima mulher (1.344.370), furtos por lugar, drogas e armas (689.173), por cidade; feminicídio e tentativa (3.690) por bairro | 2007 a 2026 | entrou |
| PR | Violência doméstica, furto e roubo por lugar (934.757), por cidade; Guarda de Curitiba (11.299) por bairro | 2020 a mar/2026 | entrou |
| BA | Mortes violentas (28.994, bairro em 14 cidades), veículos (10.888) por bairro; crimes contra a mulher (111.283) por cidade | 2022 a 2026 | entrou |
| MT | Furto e veículos (2024) e mortes (2.257) por bairro; crimes contra a mulher por cidade, com 2026 completado até out | 2019 a 2026 | entrou |
| AM | Homicídio por bairro (1.077) e mortes violentas por bairro de Manaus (4.423) | 2010 a 2014, 2025 e 2026 | entrou |
| CE | Armas e drogas apreendidas, crimes violentos contra o patrimônio (495.089), racismo, homofobia e maus-tratos a animais, por cidade | 2009 a 2026 | entrou |
| RR | Furto de celular e de veículo (15.245) e mortes (1.325), por bairro | 2019 a 2025 | entrou |
| RS | Furto (3.603.786), roubo (1.227.186), estelionato, veículos, drogas, armas, abigeato e homicídio, por cidade | 2002 a 2026 | entrou |
| SC | Violência doméstica contra a mulher (483.220), por tipo e cidade | 2020 a jul/2026 | entrou |
| PB | Mortes violentas (1.030) por bairro, só em João Pessoa | 2012 e 2013 | entrou |
| GO | Agressões socorridas pelos bombeiros (19.127), por bairro; não é registro de polícia | 2021 a 2025 | entrou |

## Páginas que bloqueiam robô

Com o Scrape.do: 992 créditos no início, em 22/12/2026; 142 gastos e 850 de sobra. As 79 páginas bloqueadas que não foram tentadas são quase todas notícia, lei, IBGE ou página de apresentação.

**Sites de governo: terminado, 44 créditos.** Quase tudo abriu com um navegador comum, sem gastar crédito.

| Alvo | Resultado |
| --- | --- |
| RS, indicadores por município | abriu: 25 planilhas, 2002 a 2026 |
| SC, painel de violência contra a mulher | abriu: tabela por cidade |
| GO, portal de dados abertos | abriu: sem dado de polícia; só bombeiros |
| PB, indicadores da SESDS | abriu: só anuários, que já tínhamos |
| AL, mortes violentas | abriu: igual ao que já temos |
| CE, painel da SUPESP | abriu: mesmos dados das planilhas da SSPDS |
| MP-SP e TCE-SC | abriu: sem número novo por cidade |
| PB, SIGSEG e painel do Tribunal de Justiça | não abriu |
| BA, dois PDFs do Ministério Público | não abriu: erro no servidor deles |
| RO, dados abertos | fora do ar |
| DF, catálogo novo | não carregou |

**Estudos e notícias: terminado, cerca de 100 créditos.** Em 40 pedidos, nenhuma página bloqueada trouxe tabela completa por cidade ou bairro. O dado da Paraíba veio de uma monografia aberta.

| Alvo | Resultado |
| --- | --- |
| ResearchGate, 12 estudos | 11 abriram: mapas, taxas, dado de saúde ou só os bairros com mais mortes |
| SciELO, UFBA e outras revistas | abriu: sem contagem por bairro |
| Fogo Cruzado, 5 relatórios | abriu: só as 5 a 10 cidades ou bairros com mais tiroteios |
| Mais Goiás e Jornal Opção | abriu: total do estado ou número solto de uma cidade |
| FAMIG, Tribunal de Justiça da PB e um estudo de PE | não abriu |
| Correio, "Mil Vidas" (mortes por bairro de Salvador, 2011 a 2021) | os arquivos saíram do ar e não têm cópia; dá para pedir ao jornal |

## O que foi corrigido

- **ES, violência doméstica:** 2022 e 2026 contavam toda violência contra a mulher, e 2023 a 2025 só a Lei Maria da Penha. A queda de 31 mil para 20 mil entre 2022 e 2023 não existiu. A série de 2019 a 2026 agora usa uma regra só. O mapa recebeu a mesma correção.
- **MG, furto de 2026 por cidade:** ia até julho, agora vai até novembro.
- **MT, violência contra a mulher de 2026:** ia até março, agora vai até outubro.
- **Endereço no campo de bairro:** 422 linhas de MG, PR, RS e SP traziam número de casa ou de apartamento. Saíram dos arquivos por bairro e continuam no total da cidade.

## O que foi descartado

- **SP, roubo de veículo de 2017:** falta 12% no estado e 19% na capital, porque a planilha não traz a Delegacia Eletrônica.
- **AC, roubos do Ministério Público em 2018:** a base tem só 65% do que o estado publica em 2019.
- **RN, painéis da PM e por localidade:** a PM cobre 20 cidades em 2025 e 109 em 2026; o outro repete o Ministério da Justiça.
- **MG, furto por lugar "Outros" e "Instituição Financeira":** sem definição clara.
- **MS, tentativa de feminicídio de 2015 a 2019:** quase metade dos casos foi desclassificada depois.
- **AM, mortes de Manaus de 2017 a 2026:** o painel da Assembleia se diz "ilustrativo de trabalho interno" e erra dois bairros.
- **AM e BA, homicídios de estudos:** um traz só os 10 bairros da Zona Norte de Manaus (2015 a 2017); o outro, só os 10 bairros com mais mortes de Salvador (2011 a 2013). O resto da cidade pareceria zerado.
- **AL, roubo em Maceió (2015 a 2017):** o estudo da UFAL só tem mapa por faixa de cor e os 10 bairros com mais casos.
- **MA, São Luís:** só traz os 10 bairros mais violentos de um semestre.
- **PB e ES, duas planilhas:** uma não diz o ano; a outra é lista de pedidos de cidadãos.
- **CE, crimes violentos de 2014 e racismo de jun/2026:** faltam meses na planilha da fonte.

## O que não dá para baixar

- **PI:** os gráficos do painel da SSP dão erro no próprio site.
- **RJ:** os dados detalhados de roubo e furto exigem CPF e termo de responsabilidade.
