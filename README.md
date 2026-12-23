# Lumini Hub Releases

Site estático (Astro) com as notas de versão do sistema Lumini Hub. As releases brutas são geradas no projeto lumini-hub (`Documentos/Planejamento/releases/`). Localmente o site as lê direto de lá; para publicar, elas são copiadas para `src/content/releases/` (o que a Vercel enxerga). O site gera uma página por release e um índice.

Em `npm run dev` existe também a tela **Backlog** (`/backlog`), montada a partir do `BACKLOG.md` do lumini-hub. Ela só existe local: não entra no `build` nem na Vercel.

## Comandos

```bash
npm install        # instala as dependências (uma vez)
npm run dev        # servidor de desenvolvimento em http://localhost:4321 (inclui /backlog)
npm run sincronizar # copia as releases da origem para src/content/releases
npm run build      # gera o site estático em dist/
npm run preview    # serve o resultado de dist/ para conferência
```

## Estrutura de pastas

```
CLAUDE.md                      instruções permanentes para o Claude Code
astro.config.mjs               site/base (ajustar na publicação) e plugin rehype
referencia/                    página e release de referência (só consulta)
novas/                         legado: não é mais usado
scripts/sincronizar-releases.mjs  origem -> src/content/releases
src/
  content.config.ts            collection "releases" (origem local ou glob + zod)
  content/releases/            um .md por release publicada, ex.: 2026.5.6.0.md (gerado)
  releases-origem.ts           loader que lê as releases brutas da origem
  releases-converter.mjs       cabeçalho bruto -> frontmatter + corpo
  backlog/                     leitura do BACKLOG.md (só dev)
  pages/backlog/[...slug].astro  tela de Backlog (só dev)
  layouts/BacklogLayout.astro, styles/backlog.css
  layouts/ReleaseLayout.astro  capa + índice fixo + corpo + rodapé
  pages/index.astro            índice de releases
  pages/releases/[...slug].astro  uma página por release
  plugins/rehype-release.mjs   transforma o HTML do Markdown (seções, itens, status...)
  styles/release.css           CSS do design aprovado
  utils.ts                     datas, links com base e ordenação
```

## Como adicionar uma release

1. Gere `Release_<versao>.md` na pasta `releases/` do planejamento do lumini-hub (origem). O cabeçalho do arquivo (título, versão do sistema/banco, tema, "Documento gerado em") vira o frontmatter.
2. Rode `npm run sincronizar` para copiar para `src/content/releases/`.
3. Rode `npm run build` para conferir e faça o commit de `src/content/releases/`: **sem isso a Vercel não publica a release nova**, pois ela não tem acesso à pasta de origem.

A pasta de origem é `C:\Projetos\lumini-hub\Documentos\Planejamento`; use a variável de ambiente `LUMINI_PLANEJAMENTO_PATH` para outro caminho.

### Frontmatter (obrigatório)

```yaml
---
versao: "5.2026.10.11"   # texto entre aspas; também é o endereço da página
banco: 32                # número: versão do banco de dados
data: 2026-10-14         # AAAA-MM-DD (aparece como dd/mm/aaaa)
tema: "Fluxo de venda com **Doca** ..."   # subtítulo da capa; aceita **negrito**
---
```

### Convenções do corpo

| Markdown | Resultado |
|---|---|
| `## 2. Novidades` | Seção numerada (o número vem do título; sem número, a seção fica sem número). Entra no índice fixo. |
| `### 2.1 Título ✅` | Item da seção, com rótulo à esquerda e etiqueta de status. |
| `### 2.3 Título ✅ (texto)` | Além do status, o texto entre parênteses vira uma segunda etiqueta (`com ` inicial é removido). |
| `#### Subtítulo` | Subtítulo pequeno em caixa alta dentro do item. |
| `> **Pendente:** ...` | Caixa de destaque âmbar (também para "Atenção:" etc.). |
| Tabelas GFM e `código` | Tabelas ganham rolagem horizontal no celular. |
| `- **Retirada:** ...` | Em listas em que todos os itens começam assim (Retirada, Entrega, Pendência), vira o grupo de cartões coloridos; senão, só a etiqueta colorida. |
| Lista em seção sem `###` | Cada item de primeiro nível vira um card. |
| Parágrafo em seção sem `###` nem lista | Caixa de informação azul. |

### Símbolos de status

| Símbolo | Etiqueta |
|---|---|
| ✅ | Testado |
| ⚠️ | Implementado, sem teste |
| ⏳ | Pendente |

Os símbolos ficam no `.md`; o plugin os troca por etiquetas com texto.

## Wiki / Manual do Usuário

Rota `/wiki` (pública). Um `.md` por módulo em `src/content/wiki/` (`NN-nome.md`; frontmatter `titulo`, `ordem`, `resumo`, `atualizado`, `versao`). O menu lateral e o índice são gerados sozinhos a partir desses arquivos. Prints em `public/wiki-images/<modulo>/`, referenciados como `/wiki-images/<modulo>/<nome>.png`.

Após cada release, use a skill `wiki-update` (`.claude/skills/wiki-update`): ela navega na homologação com o `agent-browser`, captura os prints e atualiza só os módulos afetados. Credenciais em `.env.local` (modelo em `.env.example`), nunca no repositório. A Wiki é pública: só dados fictícios nos prints.
