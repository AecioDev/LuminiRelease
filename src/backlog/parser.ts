/**
 * Interpreta o BACKLOG.md do Lumini Hub sem alterar o conteúdo:
 *   ## Grupo            → grupo (ex.: "1. Aguardando o seu teste", "5. Feito e testado")
 *   - [ ] / [x]         → tarefa (em aberto / feita e testada)
 *     **CFG-014** Título: descrição ... (testado em 29/10/2026)
 *
 * Só entram no painel os grupos que contêm tarefas (a seção "Como usar" e a tabela de
 * prefixos viram apenas introdução).
 */

export type Status = 'pendente' | 'aguardando' | 'pausado' | 'concluido';

export interface Tarefa {
  slug: string;
  codigo: string;
  prefixo: string;
  titulo: string;
  descricao: string;
  status: Status;
  grupo: string;
  adicionado: string | null;
  concluido: string | null;
  versao: string | null;
}

export interface Subgrupo {
  titulo: string | null;
  tarefas: Tarefa[];
}

export interface Grupo {
  id: string;
  titulo: string;
  texto: string[];
  subgrupos: Subgrupo[];
}

export interface Backlog {
  titulo: string;
  introducao: string[];
  prefixos: Record<string, string>;
  grupos: Grupo[];
  tarefas: Tarefa[];
}

const RE_TAREFA = /^\s*[-*]\s+\[( |x|X|~)\]\s+(.*)$/;
const RE_CODIGO = /^\*\*([A-Z]+)-(\d{3})\*\*\s*/;
const RE_PREFIXO = /^\|\s*`([A-Z]+)`\s*\|\s*(.+?)\s*\|\s*$/;
const RE_DATA_BR = /(\d{2})\/(\d{2})\/(\d{4})/;

export function slugify(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/`|\*/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** dd/mm/aaaa → AAAA-MM-DD */
function dataIso(texto: string, re: RegExp): string | null {
  const m = texto.match(re);
  return m ? `${m[3]}-${m[2]}-${m[1]}` : null;
}

/** Separa "Título: descrição". Sem dois-pontos curto no começo, o texto todo vira título. */
function separarTitulo(resto: string): { titulo: string; descricao: string } {
  const i = resto.indexOf(': ');
  if (i > 0 && i <= 110) {
    const antes = resto.slice(0, i);
    // Dois-pontos dentro de código inline (`a: b`) não separa.
    if ((antes.match(/`/g) ?? []).length % 2 === 0) {
      return { titulo: antes.trim(), descricao: resto.slice(i + 2).trim() };
    }
  }
  return { titulo: resto.trim(), descricao: '' };
}

export function interpretarBacklog(md: string): Backlog {
  const linhas = md.replace(/\r\n?/g, '\n').split('\n');
  const backlog: Backlog = { titulo: 'Backlog', introducao: [], prefixos: {}, grupos: [], tarefas: [] };
  const slugsUsados = new Set<string>();

  let grupo: Grupo | null = null;
  let subgrupo: Subgrupo | null = null;
  let ultima: Tarefa | null = null;

  for (const linha of linhas) {
    const t = linha.trim();

    if (/^#\s+/.test(t)) {
      backlog.titulo = t.replace(/^#\s+/, '');
      ultima = null;
      continue;
    }
    if (/^##\s+/.test(t)) {
      const titulo = t.replace(/^##\s+/, '');
      grupo = { id: slugify(titulo), titulo, texto: [], subgrupos: [] };
      backlog.grupos.push(grupo);
      subgrupo = null;
      ultima = null;
      continue;
    }
    if (/^###\s+/.test(t) && grupo) {
      subgrupo = { titulo: t.replace(/^###\s+/, ''), tarefas: [] };
      grupo.subgrupos.push(subgrupo);
      ultima = null;
      continue;
    }

    const mp = t.match(RE_PREFIXO);
    if (mp) {
      backlog.prefixos[mp[1]] = mp[2];
      continue;
    }

    const m = linha.match(RE_TAREFA);
    if (m && grupo) {
      let resto = m[2].trim();
      const mc = resto.match(RE_CODIGO);
      if (!mc) {
        // Item de lista comum (ex.: "Como usar"): vira texto do grupo.
        grupo.texto.push(t.replace(/^[-*]\s+/, ''));
        ultima = null;
        continue;
      }
      const codigo = `${mc[1]}-${mc[2]}`;
      resto = resto.slice(mc[0].length);
      const { titulo, descricao } = separarTitulo(resto);

      if (!subgrupo) {
        subgrupo = { titulo: null, tarefas: [] };
        grupo.subgrupos.push(subgrupo);
      }

      const marca = m[1].toLowerCase();
      const tudo = `${titulo} ${descricao}`;
      const status: Status =
        marca === 'x'
          ? 'concluido'
          : /pausad|adiad/i.test(grupo.titulo)
            ? 'pausado'
            : /aguardando/i.test(grupo.titulo) || /aguardando teste/i.test(tudo)
              ? 'aguardando'
              : 'pendente';

      let slug = codigo;
      if (slugsUsados.has(slug)) {
        let n = 2;
        while (slugsUsados.has(`${slug}-${n}`)) n++;
        slug = `${slug}-${n}`;
      }
      slugsUsados.add(slug);

      const tarefa: Tarefa = {
        slug,
        codigo,
        prefixo: mc[1],
        titulo,
        descricao,
        status,
        grupo: grupo.titulo,
        adicionado: null,
        concluido: marca === 'x' ? dataIso(tudo, new RegExp(`testado em ${RE_DATA_BR.source}`)) : null,
        versao: tudo.match(/\b(20\d{2}\.\d+\.\d+\.\d+)\b/)?.[1] ?? null,
      };
      subgrupo.tarefas.push(tarefa);
      backlog.tarefas.push(tarefa);
      ultima = tarefa;
      continue;
    }

    if (!t) continue;

    // Linha de continuação indentada de uma tarefa.
    if (ultima && /^\s{2,}/.test(linha)) {
      ultima.descricao += `\n${t}`;
      continue;
    }

    ultima = null;
    if (/^-{3,}$/.test(t) || /^\|[\s|:-]+\|$/.test(t) || /^\|\s*Prefixo\s*\|/i.test(t)) continue;
    if (grupo) grupo.texto.push(t);
    else backlog.introducao.push(t);
  }

  // Só ficam os grupos com tarefas ou com algum texto próprio relevante.
  backlog.grupos = backlog.grupos.filter((g) => g.subgrupos.some((s) => s.tarefas.length > 0));
  return backlog;
}

const escapar = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Markdown inline (código, negrito, itálico) → HTML, com o HTML original escapado. */
export function inlineHtml(texto: string): string {
  const codigos: string[] = [];
  let s = texto.replace(/`([^`]+)`/g, (_, c) => {
    codigos.push(`<code>${escapar(c)}</code>`);
    return `\u0000${codigos.length - 1}\u0000`;
  });
  s = escapar(s)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/(^|[^\w*])\*(?!\s)(.+?)(?<!\s)\*(?!\w)/g, '$1<em>$2</em>')
    .replace(/\n/g, '<br />');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => codigos[Number(i)]);
}

/** Texto puro para a busca. */
export function textoPuro(texto: string): string {
  return texto.replace(/[`*]/g, '').replace(/\s+/g, ' ').trim();
}

/** AAAA-MM-DD → dd/mm/aaaa */
export function dataBr(iso: string | null): string {
  if (!iso) return '';
  const [a, m, d] = iso.split('-');
  return `${d}/${m}/${a}`;
}

export const ROTULO_STATUS: Record<Status, string> = {
  pendente: 'Em aberto',
  aguardando: 'Aguardando teste',
  pausado: 'Pausado',
  concluido: 'Feito e testado',
};

export const CLASSE_STATUS: Record<Status, string> = {
  pendente: 'pend',
  aguardando: 'warn',
  pausado: 'warn',
  concluido: 'ok',
};
