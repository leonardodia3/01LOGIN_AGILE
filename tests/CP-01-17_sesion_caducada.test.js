// CP-01-17 — Sesión caducada
// Tipo: API/SQLite | CA3, CA4
// Datos y acción: Interna. Iniciar sesión; simular que ya venció y consultar el perfil.
// Resultado esperado: Servidor: «Tu sesión terminó. Ingresa de nuevo.»

import {caso, db, call, errorExacto} from './soporte/servidor.js';

caso("CP-01-17","Sesión caducada", async()=>{
 await call('e','/me');db.prepare('UPDATE sesiones SET vence=?').run('2000-01-01T00:00:00Z');
 await errorExacto(call('e','/me'),401,"Tu sesión terminó. Ingresa de nuevo.");
 
});
