import { readFile, writeFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const [source = 'public/catalogo.js', output = 'lib/catalogo.json'] = process.argv.slice(2);
const catalog = await readFile(source, 'utf8');
const declarations = catalog.slice(0, catalog.indexOf('const PATHS'));
if (!declarations.includes('JORNADAS =')) throw new Error('Catálogo de origem inválido');
const data = runInNewContext(declarations + '\n({ categorias: CATEGORIAS, jornadas: JORNADAS })', {}, { timeout: 500 });
for (const journey of data.jornadas) {
  journey.imagem = journey.imagem.replace(/^\./, '');
  journey.miniatura = journey.miniatura.replace(/^\./, '');
  await readFile('public' + journey.imagem);
  await readFile('public' + journey.miniatura);
}
await writeFile(output, JSON.stringify(data, null, 2) + '\n');
