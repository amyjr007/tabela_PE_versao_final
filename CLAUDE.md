# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Regras do professor (valem sempre)

As regras fixas do professor valem em toda sessão e em todo pedido, sem precisar chamar a skill.
Elas ficam em .claude/skills/regras-do-app/SKILL.md e são carregadas aqui:

@.claude/skills/regras-do-app/SKILL.md

## O que é

Um audiobook interativo da Tabela Periódica para o aluno: um app web estático (PWA), em português, sem build, sem dependências e sem testes automatizados. O aluno abre `tabela-periodica.html` no celular ou no Chromebook, e a aula avança guiada pela narração. O palco é fixo em 1280×720, e a tela só dá zoom nele. O README.md descreve, cena por cena, o que cada narração faz na tela. Leia a seção da cena antes de mexer nela.

## Arquivos

- `tabela-periodica.html` (~33 mil linhas): o app inteiro, com o CSS, o HTML e um script só. `index.html` só redireciona para ele e leva o manifesto.
- `sw.js`: o service worker. A lista `CASCA` guarda tudo o que o app precisa para abrir sem rede.
- `legendas.js`: `var LEGENDAS = { "<mp3 sem extensão>": [[início, fim, "texto"], …] }`.
- `Audios/`: as narrações e os efeitos (mp3). `videos/`, `Imagens/` e `fontes/` são servidos do próprio repositório, e nada é pedido para fora.
- `ferramentas/`: os scripts Node, rodados à mão (veja Comandos).
- `Texto/Tabela_Periódica_textos_NOVA.docx`: o texto de toda fala gravada. Fica fora do git (regra 5).

## Arquitetura (dentro do script de tabela-periodica.html)

- **A versão**: `const VERSAO`. O selo do canto lê dali, e a página registra `sw.js?v=<VERSAO>`. O sw.js tira a versão do próprio endereço e a usa como nome do cache. Subir `VERSAO` basta para o aparelho trocar o cache. Um arquivo novo (áudio, imagem, vídeo) só chega ao aparelho se entrar em `CASCA`.
- **Os slides**: `SLIDES` lista os slides; `SLIDES_COM_MESA` diz quais têm a tabela de cubos. Cada elemento é um cubo de seis faces iguais. `TP` é a API que o roteiro usa para mexer neles (`TP.gira`, `TP.acende`, `TP.salta`, `TP.coordenadas`…). O alvo pode ser um número, um símbolo, uma lista ou um pedido como `{grupo:17}`, `{familia:'halogenios'}` ou `{de:57, ate:71}`.
- **A narração**: `TRILHAS` liga cada id de trilha ao seu mp3. `TRILHA_DO_SLIDE` diz por qual trilha cada slide começa, e as trilhas seguintes se encadeiam por `SEQ.acabou`. Alguns tópicos têm a sua lista própria (`TRILHAS_6`, `TRILHAS_7`…).
- **A coreografia**: `ROTEIROS[id]` lista os eventos de cada trilha, com o tempo em segundos do áudio. **O único relógio é `som.currentTime`.** Um laço de 60 ms (e não um rAF) lê esse tempo e dispara os eventos (`efeitosDoTempo()`). Nenhum evento usa `setTimeout` próprio, para que pausar, seguir ou voltar o áudio leve a cena junto. As cenas mais novas guardam os seus tempos em constantes (`EV4`, `EV7`, `EV8`, `CARDS101`…). As frases digitadas ficam em `FRASES_*` (`de`/`ate`/`some`). O comentário de cada evento diz em que palavra ele cai, e é por essa palavra que se ressincroniza (regra 2).
- **A montagem (tecla G)**: ela solta as peças do slide para o professor arrastar e redimensionar. Ctrl+C copia as posições (`{ el, x, y, larg, alt, fonte, esc }`, em px do palco). Essas posições ficam fixadas em `LAYOUTS`. Os estilos `body.montagem …` deixam pegar as peças que na aula são invisíveis. Numa tabela encolhida, a posição tem de ser convertida de px do palco para px da tabela.
- **A navegação rápida (tecla N)**: `NAV_TOPICOS`. Cada tópico recomeça o slide do zero, aplica o `deixa()` dos tópicos anteriores e depois o `entra()` dele. `TEMPO_FORCADO` faz os eventos lerem o tempo pedido antes de o áudio saltar.
- **Os quizzes** (`QUIZ5`, `QUIZ6`, `QUIZ7L`…): as peças de arrastar usam o `arrastavel` comum e aceitam também tocar na peça e depois no lugar (`TOQUE5`). Os quizzes feitos ficam no localStorage `tabela-aluno-quizzes` (`QUIZ_FEITOS`). `QUIZ_NA_HORA` diz em que momento da narração o quiz entra.
- **A vibração**: `vibra([ms])`. Os efeitos de acerto, erro e festa já vibram por `VIBRA` (regra 4).

## Comandos

Não há build, lint nem suíte de testes. Para servir o app, qualquer servidor estático na raiz serve. Os nomes de arquivo não podem ter espaços.

```sh
# refaz as legendas com o Whisper do ffmpeg 8+ (apaga as correções feitas à mão no legendas.js)
node ferramentas/gera-legendas.mjs caminho/do/ggml-large-v3-turbo.bin
#   SRT=pasta reaproveita transcrições .srt já feitas

# refaz as fotos do carrossel em Imagens/slides/ (Node 22+ e Google Chrome); com números, só esses slides
node ferramentas/gera-miniaturas.mjs
node ferramentas/gera-miniaturas.mjs 10 11
```

Na regravação, a legenda sai do `alignment` do ElevenLabs, como manda a regra 2, e não do Whisper.

### Testar no Chrome headless

- Crie uma página `_teste*.html` (o .gitignore ignora esse nome) que carregue o app e rode o cenário. Apague a página no fim.
- Rode o Chrome com `--dump-dom` e uma URL `file:///$(cygpath -m "$(pwd)")/_teste_x.html`. Um caminho `/c/...` não devolve nada.
- No headless, o áudio quase não anda, e o `ended` nunca dispara. Para ir a um ponto, ponha `som.currentTime` no tempo e chame `efeitosDoTempo()`. Para encadear trilhas, dispare `ended` ou `error` no elemento.
- Para abrir um quiz direto, chame `calaAbertura()` antes de `QUIZ7L.abre()` (ou do quiz do tópico). Para pular a uma questão: `if(Q.q&&Q.q.limpa)Q.q.limpa(Q); Q.passo=k; Q.apresenta(Q.g)`.
- Uma captura de tela costuma pegar a cena no meio da animação. Confie nas medidas do DOM.
