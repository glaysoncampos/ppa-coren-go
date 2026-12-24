# PPA 2025–2027 · Coren-GO

Painel de acompanhamento do PPA 2025–2027 do Coren-GO (68 iniciativas, 11 objetivos
estratégicos), feito para celular e computador. Página estática, sem build e sem backend.

Desenvolvido pelo Departamento Administrativo e pela Controladoria do Coren-GO.

## Telas

- **Estratégico**: cartões de resumo, execução por objetivo (com a linha do tempo decorrido do triênio), status e números de destaque.
- **Tático**: filtros por gerente do programa, gerente do projeto, objetivo e status; busca; gráfico por gerente e lista das iniciativas.
- **Ficha**: tudo de uma iniciativa. Link direto: `#ficha/30` abre o item 30.

## Arquivos

- `index.html` — o painel inteiro. Lê a planilha `BASE_PPA.xlsx` e traz uma cópia de reserva dos dados embutida.
- `BASE_PPA.xlsx` — a base de dados (abas `Base_PPA`, `OE` e `Destaques`).
- `manifest.json`, `icons/` — instalação como app ("Adicionar à tela inicial").
- `sw.js` — guarda a última versão no aparelho para abrir sem internet.

## Como atualizar os dados

1. Atualize a planilha com o novo relatório de acompanhamento (mesmas abas e colunas).
2. Salve com o nome **BASE_PPA.xlsx**.
3. No GitHub, abra este repositório, clique em **Add file → Upload files**, envie o arquivo e confirme em **Commit changes**.

Em alguns minutos o painel mostra os dados novos. Não precisa mexer no `index.html`.
O rodapé do painel ("Atualizar dados") informa de onde os dados foram lidos.

A versão anterior do painel continua no histórico do repositório.

## Painel do EGP (pasta `egp/`)

Carteira de projetos do PPA 2025–2027 (47 projetos), com o Termo de Abertura (TAP) de cada um.
Endereço: `https://glaysoncampos.github.io/ppa-coren-go/egp/`

- **Estratégica**: cartões de resumo, projetos por situação, por objetivo estratégico e por área gerente.
- **Tática**: filtros (objetivo, situação, área), busca, lista de projetos, entregas por quadrimestre e valor estimado por OE.
- **Projeto**: ficha do projeto e o PDF do TAP. Link direto: `#projeto/30` abre o projeto 30.
- **TAPs**: todos os TAPs separados por objetivo estratégico, com busca, filtro por situação, botão para abrir o PDF e atalho para a ficha. Link direto: `#taps`.

Arquivos:

- `egp/index.html` — o painel. Lê `egp/BASE_EGP.xlsx` e traz uma cópia de reserva dos dados embutida.
- `egp/BASE_EGP.xlsx` — a base (abas `Projetos`, `OE` e `Config`). Na aba `Config`, `Mostrar valor` = `Não` esconde os valores.
- `egp/taps/` — os PDFs dos TAPs, uma pasta por objetivo estratégico.
- `egp/manifest.json`, `egp/sw.js` — instalação como app e uso sem internet.

Como atualizar:

1. **Dados**: envie a nova `BASE_EGP.xlsx` para a pasta `egp` (Add file → Upload files → Commit changes).
2. **TAP corrigido**: entre na subpasta do OE em `egp/taps`, envie o PDF com **o mesmo nome** e confirme.

## Painel do SIGAF (pasta `sigaf/`)

Aplicação dos recursos nas atividades finalísticas (Resolução Cofen nº 798/2025: mínimo de 30% da Receita Corrente Líquida).
Endereço: `https://glaysoncampos.github.io/ppa-coren-go/sigaf/`

- **Início**: percentual aplicado no ano, situação e atalhos.
- **Áreas**: Fiscalização, Processo Ético e Registro e Cadastro, com filtro de mês. Link direto: `#fiscalizacao`, `#etico`, `#registro`.
- **Análise**: aplicação acumulada, farol, receita x custo, ponte até a meta e aplicação mensal x meta. Link: `#analise`.
- **Auditoria**: filtros (ano, trimestre, mês, área, despesa), velocímetro, composição das despesas, aplicação por área e narrativa. Link: `#auditoria`.

Arquivos:

- `sigaf/index.html` — o painel. Lê `sigaf/BASE_SIGAF.xlsx` e traz uma cópia de reserva dos dados embutida.
- `sigaf/BASE_SIGAF.xlsx` — a mesma planilha do Power BI (abas `Fato_Custos`, `Fato_Receita`, `Dim_Atividade`, `Dim_Despesa`, `Dim_Calendario`).
- `sigaf/manifest.json`, `sigaf/sw.js` — instalação como app e uso sem internet.

Como atualizar: acrescente os novos meses na planilha do Power BI (mesmas abas e colunas), salve uma cópia com o nome
**BASE_SIGAF.xlsx** e envie para a pasta `sigaf` (Add file → Upload files → Commit changes).

Desenvolvido pelo Departamento Administrativo e pela Controladoria do Coren-GO.

## Radar da Fiscalização (pasta `radar/`)

Resultados trimestrais da fiscalização do Coren-GO (Resolução Cofen nº 725/2023 e Resolução Cofen nº 785/2025).
Endereço: `https://glaysoncampos.github.io/ppa-coren-go/radar/`

- **Início**: último relatório, atalhos, base legal e "Sobre este painel".
- **Estratégico**: cartões, narrativa, evolução por tipo, total por trimestre, municípios por ano e resultados. Link: `#estrategico`.
- **Tático**: planejado x realizado, não executadas, produtividade por fiscal (referência provisória de 20, não oficial), narrativa e capacidade. Link: `#tatico`.
- **Operacional**: cartões, conferência do relatório e consulta de todos os itens. Link: `#operacional`.
- **Assistente**: 6 perguntas respondidas para o trimestre escolhido e as observações da chefia. Link: `#assistente`.

Arquivos:

- `radar/index.html` — o painel. Lê `radar/Coren_GO_70_Itens_Modelado.xlsx` e traz uma cópia de reserva dos dados embutida.
- `radar/Coren_GO_70_Itens_Modelado.xlsx` — a mesma planilha do Power BI (abas `DimPeriodo`, `FatoIndicadoresTrimestrais`, `DimIndicador` e as de apoio).
- `radar/manifest.json`, `radar/sw.js` — instalação como app e uso sem internet.

Como atualizar: acrescente o novo trimestre na planilha do Power BI (mesmas abas e colunas) e envie o arquivo
**Coren_GO_70_Itens_Modelado.xlsx**, com o mesmo nome, para a pasta `radar` (Add file → Upload files → Commit changes).
O site não mostra o e-mail nem o nome da chefia (itens 2 e 3 do relatório).

## Painel do Atendimento (pasta `atendimento/`)

Como o público avalia o atendimento do Coren-GO, a partir das avaliações do AVAT (iniciativa 31 do PPA 2025–2027).
Endereço: `https://glaysoncampos.github.io/ppa-coren-go/atendimento/`

- **Estratégica**: satisfação, Tudo Ótimo, nota média, avaliações por mês, 1º x 2º semestre e o que a nova gestão precisa saber. Link: `#estrategica`.
- **Tática**: filtro de mês, as 4 perguntas, resultado por setor, horário das avaliações e o que as chefias precisam saber. Link: `#tatica`.
- **Sobre**: de onde vêm os números, como ler e privacidade. Link: `#sobre`.

Arquivos:

- `atendimento/index.html` — o painel. Lê `atendimento/BASE_ATENDIMENTO.xlsx` e traz uma cópia de reserva dos dados embutida.
- `atendimento/BASE_ATENDIMENTO.xlsx` — versão **pública** da base do Power BI (abas `Avaliacoes` e `Info`), só com as avaliações válidas.
- `atendimento/manifest.json`, `atendimento/sw.js` — instalação como app e uso sem internet.

Privacidade: o site não mostra nomes de atendentes, guichês, horário exato nem comentários do público. Setores com menos
de 30 avaliações no ano aparecem juntos em "Outros setores". A página Operacional do Power BI (com nomes) é só de uso interno.

Como atualizar: peça ao Claude (projeto "Transição 2027 · DADM/Controladoria") a versão pública da nova base e envie o arquivo
**BASE_ATENDIMENTO.xlsx**, com o mesmo nome, para a pasta `atendimento` (Add file → Upload files → Commit changes).
Nunca envie para cá a planilha do Power BI, que tem nomes e comentários.

## Painel da Ouvidoria (pasta `ouvidoria/`)

Os números da Ouvidoria do Coren-GO, a partir dos relatórios publicados no Portal da Transparência.
Endereço: `https://glaysoncampos.github.io/ppa-coren-go/ouvidoria/`

- **Estratégica**: manifestações, conclusão, comparação com o ano anterior, tipo, quem procurou e leitura para a gestão. Link: `#estrategica`.
- **Tática**: situação, pendências e tipo em cada mês, e como as manifestações chegam. Link: `#tatica`.
- **Operacional**: consulta por mês, com análise em palavras e satisfação. Link: `#operacional`.
- **Analista**: seis perguntas respondidas e a origem dos números. Link: `#analista`.

Arquivos:

- `ouvidoria/index.html` — o painel. Lê `ouvidoria/BASE_OUVIDORIA.xlsx` e traz uma cópia de reserva dos dados embutida.
- `ouvidoria/BASE_OUVIDORIA.xlsx` — a mesma base do Power BI. Tem só números, sem nomes, protocolos ou comentários.
- `ouvidoria/manifest.json`, `ouvidoria/sw.js` — instalação como app e uso sem internet.

Como atualizar: envie a nova **BASE_OUVIDORIA.xlsx**, com o mesmo nome, para a pasta `ouvidoria` (Add file → Upload files → Commit changes).
O filtro de ano abre sempre no ano mais recente.

## Transferência de Patrimônio (pasta `patrimonio/`)

Sistema para celular que transfere bens móveis entre setores: digita as placas da sala, confere, escolhe o novo responsável e gera o relatório para WhatsApp e PDF.

- `index.html`: o sistema. `sw.js`, `manifest.json` e `icon-*.png`: abrir sem sinal e ícone no celular.
- Os dados ficam em uma planilha do Google, fora deste repositório. O sistema só abre pelo link completo, que está na aba "Comece aqui" da planilha.
- **Não envie para cá** a lista de bens, a planilha nem o link completo: este repositório é público.
- Ao publicar versão nova, mude o número de `C` em `sw.js`.
