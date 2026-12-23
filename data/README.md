# Dados

Uma pasta por estado e a pasta `brasil`, tudo em CSV (UTF-8, separado por vírgula). O README de cada estado diz de onde veio o dado, o que falta nele e quantos registros tem cada arquivo.

## Um roubo por linha: `<UF>/roubos-<ano>.csv`

Existe em 15 estados: AC, AL, AM, BA, ES, MG, MS, MT, PA, PE, PR, RR, RS, SE e SP.

No Paraná, `roubos-estado-<ano>.csv` é do estado inteiro e `roubos-<ano>.csv` é só da Guarda Municipal de Curitiba.

- `data`: dia do roubo. Só mês ou só ano quando a fonte não dá o dia.
- `hora`: hora ou período do dia, como veio da fonte.
- `cidade`, `bairro`, `rua`: lugar informado pela fonte.
- `local`: tipo de lugar, como via pública ou comércio.
- `tipo`: tipo de roubo.
- `latitude`, `longitude`: posição no mapa.
- `precisao`: de onde vem a posição.
  - `ponto`: coordenada da própria fonte.
  - `rua`: a fonte só dá a rua, e a posição é o centro dela.
  - `bairro`: a posição é o centro do bairro.
  - `cidade`: só a cidade é conhecida.

Campo vazio quer dizer que a fonte não informou.

## Totais por área: os outros arquivos do estado

- `ano`, `codigo`, `area`, `total`. O código da cidade é o do IBGE.
- `latrocinios-por-cidade.csv` conta vítimas, não casos.

## Outros crimes: `<UF>/crimes-por-*.csv`

- `crimes-por-cidade.csv`, nos 27: `ano`, `codigo`, `area`, `crime`, `total`, `fonte`.
- `crimes-por-bairro-<ano>.csv`, em 18 estados (AC, AL, AM, BA, ES, GO, MG, MS, MT, PA, PB, PR, RJ, RO, RR, RS, SE e SP): igual, com `bairro`. Registro sem bairro, ou com CEP, coordenada ou número de casa no lugar do nome, fica só no arquivo por cidade.
- `DF/crimes-por-regiao-administrativa.csv`: o mesmo, por Região Administrativa.
- `brasil/crimes-por-estado.csv`: crimes que a base nacional só dá por estado.
- Um crime pode estar dentro de outro, como furto de celular dentro de furto. Não some a coluna `total` inteira. O README do estado diz o que entra em cada nome.
- Homicídio, feminicídio, tentativas, lesão corporal seguida de morte e latrocínio são do Ministério da Justiça de 2015 em diante, em número de vítimas. Antes disso, vêm do estado.
- Dois crimes com o mesmo nome em estados diferentes podem ter sido contados de forma diferente.
- O último ano é parcial. O README do estado diz até que mês.
- `codigo` vazio quer dizer que a fonte não informou a cidade.

## Números de estudos: `<UF>/estudos.csv`

Tabelas copiadas de teses, TCCs, artigos e relatórios, nos estados que publicam pouco por bairro: AL, AP, CE, DF, GO, MA, MS, PB, PE, PI, RN, RR, SC e TO. O que foi aberto e o que ficou de fora está em [PROGRESSO-ESTUDOS.md](../PROGRESSO-ESTUDOS.md).

- `de`, `ate`: primeiro e último mês do período. Alguns estudos só dão a soma de vários anos.
- `codigo`, `area`, `bairro`: cidade do IBGE e bairro. Sem bairro, o número é da cidade. Às vezes o "bairro" é uma quadra, um setor ou a área de um batalhão.
- `crime`, `total`: número impresso no estudo. Taxa, porcentagem e gráfico sem número ficaram de fora.
- `cobertura`: `completo`, ou `parcial` com o motivo. Bairro que não aparece em tabela parcial não é zero.
- `fonte`: quem gerou o dado. `estudo`, `url`, `pagina`: de onde foi copiado.
- Não some estudos entre si nem com os outros arquivos: o mesmo crime pode estar em mais de um, e o total da cidade pode vir junto com o dos bairros.

`CE/estudos-registros.csv`, `DF/estudos-registros.csv` e `GO/estudos-registros.csv` têm um crime por linha, com data e lugar, mas sem coordenada. As colunas são as dos roubos, mais `estudo`, `url` e `pagina`. Neles, `precisao` diz até onde vai o lugar informado, e `local` quer dizer que a fonte dá o nome do lugar. O do Ceará vem do relatório diário da polícia, que é uma seleção: serve para ver onde, não para contar quantos.

## Brasil

- `brasil/cidades.csv`: roubos e latrocínios por cidade e ano. Vazio quer dizer sem número na fonte, não zero.
- `brasil/roubos-de-veiculo.csv`: total por estado e ano.
- `brasil/populacao.csv` e `brasil/populacao-cidades.csv`: população estimada pelo IBGE em 2026, por estado e por cidade.
- `brasil/fontes.csv`: de onde veio cada dado.

Em `cidades.csv`, a Paraíba só tem 7 cidades e o Piauí só tem Teresina, porque a fonte não separa as outras. No Amazonas, na Bahia e no Paraná o número é o total da cidade publicado pelo estado, não a soma dos arquivos `roubos-<ano>.csv`.

## O que foi mudado

- Números de boletim de ocorrência que vinham no meio do tipo de roubo no Pará foram retirados, e um telefone que estava no campo de rua no Espírito Santo também.
- 6 roubos de São Paulo e 6 vítimas de latrocínio (MA, RN e RR) ficaram de fora, porque não deu para identificar a cidade.
- No Rio, 387 roubos de delegacias que atendem mais de uma cidade estão só em `roubos-por-delegacia.csv`.
- Um estado não deve ser comparado direto com outro: cada fonte cobre anos e tipos de roubo diferentes.
