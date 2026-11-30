// CP-01-11 — ID inexistente
// Tipo: API/SQLite | CA2
// Datos y acción: Interna. Enviar usuario '000999999', contraseña '12345678' en ingreso.
// Resultado esperado: Servidor: «ID o contraseña incorrectos.»

import {caso, eq, login, count, errorExacto} from './soporte/servidor.js';

caso("CP-01-11","ID inexistente", async()=>{
 
 await errorExacto(login("000999999","12345678"),401,"ID o contraseña incorrectos.");
 eq(count("sesiones"),0);
});
