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
