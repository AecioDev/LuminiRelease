import fs from 'node:fs';
import path from 'node:path';
import type { Loader } from 'astro/loaders';
import { PASTA_PLANEJAMENTO } from './backlog/loader';
import { converterReleaseBruta, listarReleasesBrutas } from './releases-converter.mjs';

/** Pasta de origem das releases brutas (geradas no projeto lumini-hub). */
export const PASTA_RELEASES = path.join(PASTA_PLANEJAMENTO, 'releases');

export const origemDisponivel = () => fs.existsSync(PASTA_RELEASES);

/** Loader que lê as releases brutas direto da pasta de origem, sem passar por `novas/`. */
export function releasesDaOrigem(): Loader {
  return {
    name: 'releases-origem',
    load: async ({ store, parseData, renderMarkdown, generateDigest, watcher, logger }) => {
      const carregar = async () => {
        store.clear();
        for (const caminho of listarReleasesBrutas(PASTA_RELEASES)) {
          const arquivo = path.basename(caminho);
          const bruto = fs.readFileSync(caminho, 'utf8');
          const { data, corpo } = converterReleaseBruta(bruto, arquivo);
          const id = data.versao;
          const dados = await parseData({ id, data });
          store.set({
            id,
            data: dados,
            body: corpo,
            digest: generateDigest(bruto),
            rendered: await renderMarkdown(corpo),
          });
        }
        logger.info(`${store.keys().length} release(s) lidas de ${PASTA_RELEASES}`);
      };

      await carregar();

      // No `npm run dev`, recarrega ao salvar/criar uma release na pasta de origem.
      watcher?.add(PASTA_RELEASES);
      watcher?.on('all', async (_evento, caminho) => {
        if (path.dirname(caminho) === PASTA_RELEASES) await carregar();
      });
    },
  };
}
