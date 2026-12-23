---
name: wiki-update
description: Atualiza a Wiki / Manual do Usuário do Lumini Hub (src/content/wiki) depois de uma release. Lê a release, descobre quais módulos mudaram, navega na homologação com o agent-browser, captura prints das telas e reescreve só o .md e as imagens dos módulos afetados. Use quando o usuário pedir para atualizar a Wiki, o manual ou os prints após uma release.
---

# Atualizar a Wiki após uma release

Antes de qualquer comando do agent-browser, leia o guia da versão instalada: `npx agent-browser skills get core`.

## Pré-requisitos

- `agent-browser` fica fixado no projeto (`devDependencies`): rode `npm install` e, só na primeira vez na máquina, `npx agent-browser install` (baixa o Chrome). Chame **sempre** com `npx agent-browser`, a partir da raiz do projeto: o comando sem `npx` pode abrir uma cópia global antiga. Confira com `npx agent-browser --version`.
- Credenciais **só** em `.env.local` (ignorado pelo git), nunca em arquivo versionado nem no chat:
  - `LUMINI_HOMOLOG_URL` (ex.: `http://endereco-da-homologacao`)
  - `LUMINI_HOMOLOG_USER`
  - `LUMINI_HOMOLOG_PASSWORD`

## Regras de privacidade (a Wiki é pública)

- Navegar **só em homologação**, com dados fictícios criados para o manual. Dados reais só quando indispensável e apenas os do próprio Aécio.
- Antes de salvar cada print, confira que não aparece e-mail, CPF/CNPJ, telefone, endereço ou nome de pessoa real. Se aparecer, troque por dado fictício e capture de novo.
- O nome da empresa ativa aparece no menu e na barra de status de todas as telas, e a auditoria mostra IPs. Antes de cada captura, troque-os **só na exibição** com `agent-browser eval` (empresa → "Empresa Exemplo", CNPJ → `12345678000195`, IP → `203.0.113.10`) e confira a imagem. Isso não grava nada no sistema.
- Nunca capturar a tela com a senha digitada, tokens ou a URL com parâmetros sensíveis.

## Roteiro

1. **Descobrir o que mudou.** Leia `src/content/releases/<versao>.md` (seção "2. Novidades" e "3. Correções") e liste os módulos/telas afetados. Mapeie para os arquivos de `src/content/wiki/`. Se for um módulo novo, crie `NN-nome.md` com o frontmatter (`titulo`, `ordem`, `resumo`, `atualizado`, `versao`).
2. **Abrir a homologação** com uma sessão nomeada: `npx agent-browser --session wiki open <URL>/login`, `snapshot -i`, com janela visível (`--headed`). Peça ao usuário para fazer o login nessa janela; o agente não digita a senha.
3. **Percorrer só as telas afetadas.** Janela de 1366×768 (`npx agent-browser set viewport 1366 768`); para o trecho de celular, 390×844.
4. **Capturar** com `npx agent-browser screenshot public/wiki-images/<modulo>/<nome>.png`. Nome estável em minúsculas e com hífens: o print novo **substitui** o antigo (o git mostra a diferença). Os nomes previstos estão no comentário `# PRINTS PENDENTES: ...` do frontmatter de cada `.md` (não use comentário HTML no corpo: ele vai para a página publicada).
5. **Atualizar o texto** apenas dos módulos afetados: ajuste os passos ao comportamento real da tela, insira `![descrição](/wiki-images/<modulo>/<nome>.png)` onde o print ajuda e remova o nome de `PRINTS PENDENTES` quando o print existir. Não reescreva o que não mudou.
6. **Atualizar o frontmatter** dos módulos conferidos: `atualizado` (data de hoje) e `versao`.
7. **Verificar:** `npm run build` e abrir `/wiki/<modulo>/` no `npm run dev`. Feche a sessão com `npx agent-browser --session wiki close`.
8. Resumir para o usuário o que mudou e o que ficou sem print. **Não** fazer commit/push sem pedido.

## Observação

A homologação atende só em `http`, e o Chrome sem janela recusa o endereço com `net::ERR_BLOCKED_BY_CLIENT`. Abra com janela visível (`npx agent-browser --session wiki --headed open <URL>/login`) e deixe o usuário decidir sobre o aviso de site não seguro e fazer o login. Se ainda assim falhar, não tente contornar. Avise o usuário e peça para liberar o acesso ou para fornecer os prints manualmente.
