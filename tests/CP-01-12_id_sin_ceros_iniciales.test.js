// CP-01-12 — ID sin ceros iniciales
// Tipo: API/SQLite | CA2
// Datos y acción: Interna. Enviar usuario '900003', contraseña '12345678' en ingreso.
// Resultado esperado: Servidor: «ID o contraseña incorrectos.»

import {caso, eq, login, count, errorExacto} from './soporte/servidor.js';

caso("CP-01-12","ID sin ceros iniciales", async()=>{
 
 await errorExacto(login("900003","12345678"),401,"ID o contraseña incorrectos.");
 eq(count("sesiones"),0);
});
