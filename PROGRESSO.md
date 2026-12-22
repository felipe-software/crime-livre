# Progresso da coleta

Registro do que foi baixado, do que falhou e por quê. Só contagens por cidade e por bairro entram no repositório; os arquivos brutos ficam fora.

## 22/12/2026: nova tentativa dos downloads que falharam

| Resultado dos 409 links | Links |
| --- | --- |
| Baixou | 163 |
| Site bloqueia robô | 122 |
| Fora do ar ou com erro | 78 |
| Página não existe mais | 46 |

Dos 194 painéis Power BI, 178 abriram. Os outros 16 foram removidos ou pedem login.

## O que entrou em `data/`

| Estado | Dado | Anos | Situação |
| --- | --- | --- | --- |
| MG | Furto (3.972.933), lesão corporal (991.997), furto de veículo (301.628), roubo de veículo (122.438), furto por lugar e homicídio (47.643 vítimas), por bairro | 2012 a 2026; veículo e lugar desde 2015 | entrou |
| SP | Celulares e veículos, por bairro | 2017 a 2026 | em andamento |
| ES | Furtos e roubos, por bairro | 2018 a 2026 | em andamento |
| RO | Ocorrências e violência doméstica, por bairro | 2015 a 2026 | em andamento |
| SE | Crimes com vítima mulher (301.906) e feminicídio, por bairro | 2021 a 2026; feminicídio desde 2017 | entrou |
| AC | Violência doméstica contra a mulher (46.457) e mortes violentas (1.805), por bairro | 2018 a 2026 | entrou |
| MS | Feminicídio (363) e tentativa (669); bairro só em Campo Grande | 2015 a 2026 | entrou |
| RJ | Crimes com vítima mulher (1.344.370), furtos por lugar, drogas e armas (689.173), por cidade; feminicídio e tentativa (3.690) por bairro | 2007 a 2026 | entrou |
| PR | Violência doméstica, furto e roubo por lugar (934.757), por cidade; Guarda de Curitiba (11.299) por bairro | 2020 a mar/2026 | entrou |
| BA, MT, AM, MA | Mortes e roubos, por bairro | varia | em andamento |

## Páginas que bloqueiam robô

Em andamento, com o Scrape.do: 992 créditos no início, em 22/12/2026.

## O que foi descartado

- **AC, roubos do Ministério Público em 2018:** a base tem só 65% do que o estado publica em 2019.
- **RN, painéis da PM e por localidade:** a PM cobre 20 cidades em 2025 e 109 em 2026; o outro repete o Ministério da Justiça.
- **MG, furto por lugar "Outros" e "Instituição Financeira":** sem definição clara.
- **MS, tentativa de feminicídio de 2015 a 2019:** quase metade dos casos foi desclassificada depois.

## O que não dá para baixar

- **PI:** os gráficos do painel da SSP dão erro no próprio site.
- **RJ:** os dados detalhados de roubo e furto exigem CPF e termo de responsabilidade.
