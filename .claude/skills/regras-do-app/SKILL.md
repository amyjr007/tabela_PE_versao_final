---
name: regras-do-app
description: Regras fixas do professor para o app da tabela periódica. Use SEMPRE que for modificar qualquer coisa no app (tabela-periodica.html, sw.js, legendas.js, Audios) e sempre que o professor pedir para gravar ou regravar uma narração, uma dica ou uma fala.
---

# Regras do app da tabela periódica

As regras abaixo foram dadas pelo professor e valem para todo pedido.
Novas regras entram no fim, numeradas.

## 1. Toda modificação vai pro git (commit e push)

Toda modificação no app termina com commit e push, sem perguntar antes.

1. Faça a mudança e suba `const VERSAO = 'vNN.N'` no tabela-periodica.html.
2. Teste no Chrome headless quando der. A página de teste deve se chamar `_teste*.html`, porque o .gitignore ignora esse nome. Apague a página no fim.
3. Faça `git add` só dos arquivos da mudança. Os ícones, as imagens, o RESUMO-PE.md e o quiz_topico6_grupos_A_B.md, que não estão no git, ficam de fora. O `.claude/settings.local.json` também fica de fora.
4. Escreva a mensagem em português, no formato `vNN.N · <o que mudou>`, com a linha `Co-Authored-By` no fim.
5. Faça `git push`.
6. Na resposta ao professor, diga a versão e o hash do commit.

Se o push falhar, diga isso ao professor e mostre o erro. Nunca use push forçado.

## 2. Regravar é também ressincronizar

Quando o professor pede para regravar uma narração, a gravação nova não basta. Todo evento ligado a ela tem de ser ressincronizado com o áudio novo.

1. **Grave** pela receita do ElevenLabs que está na memória (gravacao-elevenlabs). Use eleven_v4 e a voz pedida: voz 2 = Leonardo, voz 1 = Lendário. Use o endpoint `with-timestamps` e guarde o JSON do `alignment`. A chave vem só de `$env:ELEVENLABS_API_KEY`; nunca grave a chave num arquivo nem a mostre.
2. **Dê um nome novo** ao arquivo (`_v2`, `_v3`…), porque o cache do celular guarda o arquivo antigo de mesmo nome. Aponte a trilha para ele (`TRILHAS`, ou o lugar onde a fala é tocada). Ponha o nome novo no `CASCA` do sw.js e apague o antigo com `git rm`.
3. **Ache os eventos da trilha.** Procure no tabela-periodica.html todos os tempos ligados àquela fala: o `ROTEIROS[id]`, as `FRASES_*` (o `de`, o `ate` e o `some` da escrita), as constantes de tempo da cena (`EV4.AM4`, `EV7`, `CARDS101` e outras, que têm campos como `gas:35.55`), a mão da demonstração, as pausas e o `QUIZ_NA_HORA`. Os comentários de cada cena dizem em que palavra cada evento cai.
4. **Ressincronize pela palavra, não pela proporção.** Para cada evento, ache a palavra em que ele caía na fala antiga, pelo comentário, pela legenda antiga ou pelo texto da frase digitada. Depois ache o tempo da mesma palavra no `alignment` do áudio novo e troque o número. Um evento que acompanha uma frase digitada começa quando a frase começa a ser dita e acaba quando ela termina.
5. **Refaça a legenda** da trilha no legendas.js. A chave é o nome do mp3 sem a extensão. Os tempos `[início, fim, texto]` saem do `alignment`, cortando cada legenda em até cerca de 84 caracteres.
6. **Teste no Chrome headless** os pontos de evento principais (`som.currentTime` em cada um) e confira que cada coisa aparece na hora certa.
7. Siga a regra 1: suba a versão, faça o commit e o push. Na mensagem, diga o que foi regravado e quais eventos mudaram de tempo.
8. Na resposta ao professor, liste os eventos com o tempo antigo e o novo, para ele conferir no app.

## 3. Erros de português no texto de gravação: corrigir e avisar

Quando o professor manda um texto para gravar ou regravar, leia antes de gravar
e corrija os erros de português (ortografia, acentuação, concordância, pontuação
que muda a leitura, palavra trocada como "que" por "quer"). Grave já com o texto
corrigido — a legenda também sai corrigida.

- Não mude o estilo: a fala coloquial e as escolhas do professor ficam como estão
  ("pra", "tá", "Vamo lá" e as tags como `[short pause]`). Só o que é erro.
- Na resposta, diga cada correção feita, no formato "escrito → gravado", para ele
  conferir (por exemplo: "você que relembrar" → "você quer relembrar").
- Na dúvida se algo é erro ou intenção, grave como está e pergunte na resposta.

## 4. Eventos respondem com vibração no celular e no tablet

Toda interação nova do aluno (tocar num card que funciona como botão, num botão, num interruptor, confirmar, ligar) responde com uma vibração curta em celulares e tablets.

- Use `vibra([ms])`, que já ignora o mouse, a montagem e a aba escondida. Um toque simples leva 6–12 ms; uma confirmação (Ligar, Pronto, Conferir), cerca de 20 ms.
- O toque genérico já vibra pelo ouvinte global de `pointerdown`, para `button`, `.pc`, `[role="button"]`, `.bt5` e outros. Um elemento novo clicável tem de entrar nesse seletor, ou chamar `vibra` no próprio clique.
- Acerto, erro e festa já vibram pelos efeitos (`VIBRA`).

## 5. Todo texto gravado vai para o documento do Word

Todo texto gravado ou regravado (narração, versão "de novo", comando ou dica de quiz) tem de constar em `Texto/Tabela_Periódica_textos_NOVA.docx`, no lugar do áudio dele.

- Regravação: troque o texto antigo pelo novo, já com as correções, e marque no rótulo vermelho o arquivo novo (por exemplo "Audio_tabela_7.1 (regravado: audio_tabela_7.1_v2)").
- Versão nova de um áudio (de novo, A/B): ponha um rótulo vermelho próprio logo depois do áudio original, dizendo quando ela toca.
- Quiz: uma seção por tópico, com a questão em negrito, o comando e a dica (em roxo) de cada versão.
- No documento, os números e as siglas ficam como na tela ("grupo 17", "8B"), não por extenso como no texto da voz.
- Edite o XML (`word/document.xml`) sem refazer o resto do arquivo, e guarde uma cópia do original no scratchpad antes. O .docx não vai para o git (o .gitignore ignora `*.docx`): ele fica só na pasta do OneDrive.
