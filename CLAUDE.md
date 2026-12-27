# Lumini Hub Releases — instruções permanentes

Projeto Astro estático com as notas de versão do Lumini Hub. Responda sempre em português do Brasil.

## Origem dos dados

Tudo vem da pasta de planejamento do projeto lumini-hub (`C:\Projetos\lumini-hub\Documentos\Planejamento`, ou o caminho em `LUMINI_PLANEJAMENTO_PATH`):

- `releases/Release_<versao>.md`: releases brutas, geradas no lumini-hub. O site as lê direto de lá (`src/releases-origem.ts`); o cabeçalho (título, versão, tema, data) vira frontmatter automaticamente.
- `BACKLOG.md`: alimenta a tela de Backlog, que **só existe em `npm run dev`** (nunca entra no build nem na Vercel).

A pasta `novas/` não é mais usada (fica só como histórico). `Referencia/` é só consulta.

## Fluxo "nova release"

A Vercel não enxerga a pasta de origem: ela publica só `src/content/releases/`. Por isso, ao receber uma release nova:

1. Confirme que `releases/Release_<versao>.md` existe na origem. Leia o arquivo inteiro. **Nunca** resuma, reescreva, traduza ou omita conteúdo. Se algo parecer errado ou duplicado, avise no final em vez de corrigir (o ajuste é feito na origem, no lumini-hub).
2. Rode `npm run sincronizar`: converte as releases da origem para `src/content/releases/<versao>.md` (frontmatter `versao`, `data`, `tema` + corpo igual ao bruto). Só cria/atualiza o que mudou.
3. Se o script reclamar do cabeçalho (falta versão, tema ou data), a correção é no `.md` de origem. O corpo deve seguir as convenções do README. O formato atual tem só `## 1. Novidades` e `## 2. Correções`, com listas; a versão do banco não entra na release.
4. Rode `npm run build`. Se falhar, corrija o problema na origem (não no layout) e repita.
5. Termine com um resumo curto: versão criada, quantidade de seções e itens, e qualquer dúvida de conteúdo.

## Regras

- Não altere `ReleaseLayout.astro`, `release.css` nem o plugin ao criar uma release. Mudanças de design só se o usuário pedir.
- Não faça commit, push ou deploy sem pedido. `src/content/releases/` precisa estar atualizado e commitado para o site publicado refletir a release.
- Datas no site: dd/mm/aaaa. Versão sempre como string.
- Não crie rotas do Backlog fora do modo dev (`import.meta.env.DEV`).
- Os arquivos em `src/content/releases/` são gerados por `npm run sincronizar`; evite editá-los à mão.

## Wiki

- A Wiki (`src/content/wiki`, rota `/wiki`) é pública: nada de dados reais de clientes nos textos ou prints.
- Skills do projeto ficam em `.claude/skills/`. O `agent-browser` é dependência do projeto: chame sempre com `npx agent-browser`.
- Após uma release, siga a skill `wiki-update`. O plugin `rehype-release` ignora a Wiki; não o altere para ela.
- Credenciais da homologação só em `.env.local` (ignorado pelo git).
