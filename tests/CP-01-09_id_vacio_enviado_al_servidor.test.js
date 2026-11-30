// CP-01-09 — ID vacío enviado al servidor
// Tipo: API/SQLite | CA2
// Datos y acción: Interna. Enviar al servidor el ID vacío y la contraseña 12345678.
// Resultado esperado: Servidor: «Escribe tu ID de usuario.»

import {caso, eq, login, count, errorExacto} from './soporte/servidor.js';

caso("CP-01-09","ID vacío enviado al servidor", async()=>{
 
 await errorExacto(login('', '12345678'),400,"Escribe tu ID de usuario.");
 eq(count("sesiones"),0);
});
