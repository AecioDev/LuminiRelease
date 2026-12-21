---
name: wiki-update
description: Atualiza a Wiki / Manual do Usuário do Lumini Hub (src/content/wiki) depois de uma release. Lê a release, descobre quais módulos mudaram, navega na homologação com o agent-browser, captura prints das telas e reescreve só o .md e as imagens dos módulos afetados. Use quando o usuário pedir para atualizar a Wiki, o manual ou os prints após uma release.
---

# Atualizar a Wiki após uma release

Antes de qualquer comando `agent-browser`, leia o guia da versão instalada: `agent-browser skills get core`.

## Pré-requisitos

- `agent-browser` instalado (`npm i -g agent-browser && agent-browser install`). No Windows há uma cópia antiga em `%LOCALAPPDATA%\pnpm` que pode vir primeiro no PATH; confira com `agent-browser --version` (esperado 0.45+) ou chame `%APPDATA%\npm\agent-browser.cmd`.
- Credenciais **só** em `.env.local` (ignorado pelo git), nunca em arquivo versionado nem no chat:
  - `LUMINI_HOMOLOG_URL` (ex.: `http://64.181.183.243`)
  - `LUMINI_HOMOLOG_USER`
  - `LUMINI_HOMOLOG_PASSWORD`

## Regras de privacidade (a Wiki é pública)

- Navegar **só em homologação**, com dados fictícios criados para o manual. Dados reais só quando indispensável e apenas os do próprio Aécio.
- Antes de salvar cada print, confira que não aparece e-mail, CPF/CNPJ, telefone, endereço ou nome de pessoa real. Se aparecer, troque por dado fictício e capture de novo.
- Nunca capturar a tela com a senha digitada, tokens ou a URL com parâmetros sensíveis.

## Roteiro

1. **Descobrir o que mudou.** Leia `src/content/releases/<versao>.md` (seção "2. Novidades" e "3. Correções") e liste os módulos/telas afetados. Mapeie para os arquivos de `src/content/wiki/`. Se for um módulo novo, crie `NN-nome.md` com o frontmatter (`titulo`, `ordem`, `resumo`, `atualizado`, `versao`).
2. **Abrir a homologação** com uma sessão nomeada: `agent-browser --session wiki open <URL>/login`, `snapshot -i`, `fill`/`click` nos campos de login com as variáveis do `.env.local`.
3. **Percorrer só as telas afetadas.** Janela de 1366×768 (`agent-browser set viewport 1366 768`); para o trecho de celular, 390×844.
4. **Capturar** com `agent-browser screenshot public/wiki-images/<modulo>/<nome>.png`. Nome estável em minúsculas e com hífens: o print novo **substitui** o antigo (o git mostra a diferença). Os nomes previstos estão nos comentários `<!-- PRINT: ... -->` no topo de cada `.md`.
5. **Atualizar o texto** apenas dos módulos afetados: ajuste os passos ao comportamento real da tela, insira `![descrição](/wiki-images/<modulo>/<nome>.png)` onde o print ajuda e remova o nome do comentário `PRINT` quando o print existir. Não reescreva o que não mudou.
6. **Atualizar o frontmatter** dos módulos conferidos: `atualizado` (data de hoje) e `versao`.
7. **Verificar:** `npm run build` e abrir `/wiki/<modulo>/` no `npm run dev`. Feche a sessão com `agent-browser --session wiki close`.
8. Resumir para o usuário o que mudou e o que ficou sem print. **Não** fazer commit/push sem pedido.

## Observação

Se a navegação falhar com `net::ERR_BLOCKED_BY_CLIENT`, a origem está bloqueada neste ambiente: não tente contornar. Avise o usuário e peça para liberar o acesso ou para fornecer os prints manualmente.
