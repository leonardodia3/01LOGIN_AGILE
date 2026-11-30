// CP-01-10 — Contraseña vacía
// Tipo: API/SQLite | CA2
// Datos y acción: Interna. Enviar al servidor el ID 000900003 y la contraseña vacía.
// Resultado esperado: Servidor: «ID o contraseña incorrectos.»

import {caso, eq, login, count, errorExacto} from './soporte/servidor.js';

caso("CP-01-10","Contraseña vacía", async()=>{
 
 await errorExacto(login("000900003",""),401,"ID o contraseña incorrectos.");
 eq(count("sesiones"),0);
});
