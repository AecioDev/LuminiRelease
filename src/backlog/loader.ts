import fs from 'node:fs';
import path from 'node:path';
import { interpretarBacklog, type Backlog } from './parser';

/** Pasta de planejamento do Lumini Hub (onde ficam o BACKLOG.md e a pasta releases/). */
export const PASTA_PLANEJAMENTO =
  process.env.LUMINI_PLANEJAMENTO_PATH || 'C:\\Projetos\\lumini-hub\\Documentos\\Planejamento';

const CAMINHO_BACKLOG = path.join(PASTA_PLANEJAMENTO, 'BACKLOG.md');

/**
 * Lê o BACKLOG.md direto do disco. O Backlog só existe no servidor de desenvolvimento
 * (`npm run dev`): em `npm run build`/`preview` (e na Vercel) nenhuma rota /backlog é gerada.
 */
export function carregarBacklog(): { backlog: Backlog; disponivel: boolean } {
  if (!import.meta.env.DEV || !fs.existsSync(CAMINHO_BACKLOG)) {
    return { backlog: interpretarBacklog(''), disponivel: false };
  }
  const md = fs.readFileSync(CAMINHO_BACKLOG, 'utf8');
  return { backlog: interpretarBacklog(md), disponivel: true };
}
