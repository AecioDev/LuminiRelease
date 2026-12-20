import fs from 'node:fs';
import path from 'node:path';

/**
 * Cabeçalho do .md bruto (gerado no lumini-hub):
 *   # Lumini Hub — Release X
 *   **Versão do sistema:** X · **Versão do banco de dados:** N (...)
 *   **Tema da versão:** ...
 *   *Documento gerado em AAAA-MM-DD ... Legenda:* ...
 *   ---
 * Os campos viram frontmatter e essas linhas saem do corpo; o resto fica igual.
 */
export function converterReleaseBruta(texto, arquivo) {
  const md = texto.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const inicioCorpo = md.search(/^##\s/m);
  if (inicioCorpo < 0) throw new Error(`${arquivo}: nenhuma seção "## " encontrada.`);
  const cabecalho = md.slice(0, inicioCorpo);

  const versao = cabecalho.match(/\*\*Vers[ãa]o do sistema:\*\*\s*([\d.]+)/)?.[1];
  const banco = cabecalho.match(/\*\*Vers[ãa]o do banco de dados:\*\*\s*(\d+)/)?.[1];
  const data = cabecalho.match(/Documento gerado em (\d{4}-\d{2}-\d{2})/)?.[1];
  const tema = cabecalho.match(/^\*\*Tema da vers[ãa]o:\*\*\s*(.+)$/m)?.[1]?.trim();

  const faltando = Object.entries({ versao, banco, data, tema })
    .filter(([, v]) => !v)
    .map(([k]) => k);
  if (faltando.length) {
    throw new Error(`${arquivo}: cabeçalho sem ${faltando.join(', ')} (veja o formato em CLAUDE.md).`);
  }

  return {
    data: { versao, banco: Number(banco), data, tema },
    corpo: md.slice(inicioCorpo).trimEnd() + '\n',
  };
}

/** Monta o .md final (frontmatter + corpo), no mesmo formato de src/content/releases. */
export function montarMarkdown({ data, corpo }) {
  const fm = [
    '---',
    `versao: ${JSON.stringify(data.versao)}`,
    `banco: ${data.banco}`,
    `data: ${data.data}`,
    `tema: ${JSON.stringify(data.tema)}`,
    '---',
    '',
  ].join('\n');
  return `${fm}\n${corpo}`;
}

export function listarReleasesBrutas(pasta) {
  return fs.readdirSync(pasta).filter((f) => /^Release_.+\.md$/i.test(f)).map((f) => path.join(pasta, f));
}
