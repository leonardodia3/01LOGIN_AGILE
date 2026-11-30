// CP-01-15 — Cuenta académica antigua
// Tipo: API/SQLite | CA2
// Datos y acción: Interna. Marcar 000900003 como no vigente en base de prueba; enviar ese ID y contraseña 12345678 a ingreso.
// Resultado esperado: Servidor: «ID o contraseña incorrectos.»

import {caso, eq, db, login, count, errorExacto} from './soporte/servidor.js';

caso("CP-01-15","Cuenta académica antigua", async()=>{
 db.prepare('UPDATE usuarios SET vigente=0 WHERE id=3').run();
 await errorExacto(login("000900003","12345678"),401,"ID o contraseña incorrectos.");
 eq(count("sesiones"),0);
});
