// CP-01-16 — Perfil sin sesión
// Tipo: API/SQLite | CA3, CA4
// Datos y acción: Interna. Intentar consultar el perfil en el servidor sin haber iniciado sesión.
// Resultado esperado: Servidor: «Tu sesión terminó. Ingresa de nuevo.»

import {caso, http, errorExacto} from './soporte/servidor.js';

caso("CP-01-16","Perfil sin sesión", async()=>{
 
 await errorExacto(http('/me'),401,"Tu sesión terminó. Ingresa de nuevo.");
 
});
