// CP-01-13 — ID con letras
// Tipo: API/SQLite | CA2
// Datos y acción: Interna. Enviar usuario '00090000A', contraseña '12345678' en ingreso.
// Resultado esperado: Servidor: «ID o contraseña incorrectos.»

import {caso, eq, login, count, errorExacto} from './soporte/servidor.js';

caso("CP-01-13","ID con letras", async()=>{
 
 await errorExacto(login("00090000A","12345678"),401,"ID o contraseña incorrectos.");
 eq(count("sesiones"),0);
});
