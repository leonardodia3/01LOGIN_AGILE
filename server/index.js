import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { crearApp } from './app.js';
import { db } from './db.js';
import {inicioLocalDemo,agregarEstudiantesDemo} from './estudiantes-demo.js';
if (!existsSync(resolve('dist/index.html'))) {
  console.error('Primero prepara la interfaz: npm.cmd run build (Windows) o npm run build.');
  process.exit(1);
}
const puerto = Number(process.env.PORT || 3000);
const app=crearApp();
if(inicioLocalDemo()){try{const n=agregarEstudiantesDemo();if(n)console.log('Cuentas locales adicionales creadas: '+n);}catch(e){console.warn('No se agregaron cuentas: '+e.message);}}
const servidor = app.listen(puerto, '127.0.0.1', () => {
  console.log(`\nBiblioteca UPAO → http://localhost:${puerto}`);
  console.log('Para cerrar el programa usa Ctrl + C.\n');
});
process.on('SIGINT', () => servidor.close(() => { db.close(); process.exit(0); }));
