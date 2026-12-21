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

## Brasil

- `brasil/cidades.csv`: roubos e latrocínios por cidade e ano. Vazio quer dizer sem número na fonte, não zero.
- `brasil/roubos-de-veiculo.csv`: total por estado e ano.
- `brasil/populacao.csv`: população estimada pelo IBGE.
- `brasil/fontes.csv`: de onde veio cada dado.

Os arquivos de `brasil` ainda não incluem os roubos de AP, MT, PB e PI nem os do Paraná inteiro.

## O que foi mudado

- Números de boletim de ocorrência que vinham no meio do tipo de roubo no Pará foram retirados, e um telefone que estava no campo de rua no Espírito Santo também.
- 6 roubos de São Paulo e 6 vítimas de latrocínio (MA, RN e RR) ficaram de fora, porque não deu para identificar a cidade.
- No Rio, 387 roubos de delegacias que atendem mais de uma cidade estão só em `roubos-por-delegacia.csv`.
- Um estado não deve ser comparado direto com outro: cada fonte cobre anos e tipos de roubo diferentes.
