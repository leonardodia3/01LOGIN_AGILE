// Busca un CP en el catálogo y localiza su declaración real (no sus comentarios).
import { readFileSync } from 'node:fs';
const id = (process.argv[2] || '').trim().toUpperCase();
const cat = JSON.parse(readFileSync('docs/casos-trazables.json','utf8'));
const caso = cat.find(c => c.id === id);
if (!caso) {
  console.error('Caso no encontrado. Ejemplo: npm.cmd run test:ubicar -- CP-01-06');
  process.exit(2);
}
const fuente = readFileSync(caso.archivo,'utf8').split(/\r?\n/);
const declaracion = new RegExp("^\\s*caso\\(\\s*(['\"])"+id+"\\1\\s*,");
const lineas = fuente.flatMap((linea,i)=>declaracion.test(linea)?[i+1]:[]);
if (lineas.length !== 1) {
  console.error('Se esperaba una declaración única de '+id+' en '+caso.archivo);
  process.exit(1);
}
console.log(`${caso.id} — ${caso.titulo}`);
console.log(`Archivo: ${caso.archivo}`);
console.log(`Línea: ${lineas[0]}`);
console.log(`Tipo: ${caso.tipo}`);
console.log(`Abrir en VS Code: code -g "${caso.archivo}:${lineas[0]}"`);
console.log(`Ejecutar: npm.cmd run test:caso -- ${caso.id}`);
