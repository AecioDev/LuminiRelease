// Copia as releases da pasta de origem (lumini-hub) para src/content/releases,
// que é o que a Vercel publica. Uso: npm run sincronizar
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { converterReleaseBruta, listarReleasesBrutas, montarMarkdown } from '../src/releases-converter.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const planejamento =
  process.env.LUMINI_PLANEJAMENTO_PATH || 'C:\\Projetos\\lumini-hub\\Documentos\\Planejamento';
const origem = path.join(planejamento, 'releases');
const destino = path.join(raiz, 'src', 'content', 'releases');

if (!fs.existsSync(origem)) {
  console.error(`Pasta de origem não encontrada: ${origem}`);
  process.exit(1);
}
fs.mkdirSync(destino, { recursive: true });

let novas = 0;
let atualizadas = 0;
for (const arquivo of listarReleasesBrutas(origem)) {
  const r = converterReleaseBruta(fs.readFileSync(arquivo, 'utf8'), path.basename(arquivo));
  const saida = path.join(destino, `${r.data.versao}.md`);
  const conteudo = montarMarkdown(r);
  const existe = fs.existsSync(saida);
  if (existe && fs.readFileSync(saida, 'utf8').replace(/\r\n/g, '\n') === conteudo) continue;
  fs.writeFileSync(saida, conteudo, 'utf8');
  existe ? atualizadas++ : novas++;
  console.log(`${existe ? 'atualizada' : 'nova'}: ${r.data.versao}`);
}
console.log(`Sincronizado: ${novas} nova(s), ${atualizadas} atualizada(s). Confira com git status antes do commit.`);
