# apresentacao-sistema-mb

Apresentação do Sistema MB para o escritório: como o sistema ajuda o trabalho dos advogados e da administração no dia a dia, a Lista mãe que está chegando e o uso do sistema pelo Claude.

Feita em HTML, CSS e JavaScript puros, sem biblioteca nem etapa de build, para funcionar direto no GitHub Pages e ser fácil de mudar.

## Como apresentar

- **→**, **espaço** ou **PageDown**: avança (em alguns slides, os itens aparecem um de cada vez).
- **←** ou **PageUp**: volta.
- **N**: notas do apresentador.
- **P**: notas numa janela à parte (`notas.html`), para o monitor de quem apresenta.
- **V**: todos os slides.
- **T**: tela cheia.
- **Esc**: fecha a janela aberta.
- No celular, deslizar para o lado.

Cada slide tem endereço próprio (`#listas`, `#clientes`...), então dá para mandar o link de um slide.

### Com dois monitores (notas só para quem apresenta)

1. Abra a apresentação e aperte **P** (ou o botão do quadro-negro nos controles). As notas abrem numa janela à parte.
2. Leve a janela de notas para a tela do seu computador.
3. Na janela da apresentação, no telão, aperte **T** para a tela cheia.

A janela de notas mostra as notas do slide atual, o próximo slide, o tempo desde o começo e quantos itens ainda vão aparecer. Ela também passa os slides: setas, espaço ou os botões Anterior e Próximo. Se a apresentação recarregar, a janela de notas se liga de novo sozinha. Se o navegador bloquear a janela, permita pop-ups para a página e aperte **P** de novo.

## Dados reais e dados de exemplo

O site do GitHub Pages é **público**. Por isso:

- `js/dados.js` vai para o GitHub e tem só **dados de exemplo** e números arredondados.
- `js/dados-reais.js` tem os **dados reais** do sistema (nomes de clientes, números de processo). Ele está no `.gitignore` e **nunca** vai para o GitHub.
- Abrindo a apresentação pelo próprio computador (dois cliques no `index.html`, ou um servidor em `localhost`), os slides usam os dados reais. Pelo GitHub Pages, usam os de exemplo.
- Para ver a versão pública no computador, acrescente `?exemplo` ao endereço.

Os dois arquivos têm o mesmo formato. Para trocar um exemplo, edite o valor correspondente.

## Onde mexer

| Arquivo | O que tem |
| --- | --- |
| `index.html` | Os slides (cada `<section class="slide">`) e as notas do apresentador (`<aside class="notas">`). |
| `css/estilo.css` | Cores, fontes e o desenho das telas, com as mesmas cores do sistema. |
| `js/apresentacao.js` | A navegação: teclas, toque, progresso, notas, visão geral e tela cheia. |
| `notas.html`, `js/notas.js`, `css/notas.css` | A janela de notas do apresentador, que conversa com a apresentação. |
| `js/preencher.js` | Preenche as telas desenhadas com os dados. |
| `js/dados.js` / `js/dados-reais.js` | Os dados que aparecem nas telas. |

Num slide:

- `data-anima` faz o elemento entrar com animação.
- `data-passo` faz ele aparecer a cada avanço.
- `data-passo="entra"` faz o mesmo, mas o elemento só ocupa espaço quando aparece.

## Rodar no computador

Dois cliques no `index.html` já funcionam. Para um servidor local:

```
python -m http.server 8000
```

Depois, abra http://localhost:8000.
