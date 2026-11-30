// CP-01-06 — Caducidad y hash de credenciales
// Tipo: API/SQLite | CA4, CA5
// Datos y acción: Interna. Ingresar con 000900003 y 12345678. Revisar la clave almacenada y simular el vencimiento de sesión.
// Resultado esperado: La clave almacenada no es legible. Al vencer la sesión, se rechaza la consulta del perfil; ver CP-01-17.

import {caso, assert, neq, one, ok, db, call, errorExacto, verificar} from './soporte/servidor.js';

caso("CP-01-06","Caducidad y hash de credenciales",async()=>{
  ok(await call('e','/me'));let u=one('SELECT clave FROM usuarios WHERE id=?',3);neq(u.clave,'12345678');assert.ok(verificar('12345678',u.clave));db.prepare('UPDATE sesiones SET vence=?').run('2000-01-01T00:00:00.000Z');await errorExacto(call('e','/me'),401,'Tu sesión terminó. Ingresa de nuevo.');
});
