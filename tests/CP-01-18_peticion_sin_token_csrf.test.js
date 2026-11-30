// CP-01-18 — Petición sin token CSRF
// Tipo: API/SQLite | CA3, CA4
// Datos y acción: Interna. Ingresar como estudiante. enviar la orden de cerrar sesión sin el código de seguridad de la petición.
// Resultado esperado: Servidor: «Recarga la página e inicia sesión de nuevo.»

import {caso, call, http, sessions, errorExacto} from './soporte/servidor.js';

caso("CP-01-18","Petición sin token CSRF", async()=>{
 await call('e','/me');
 await errorExacto(http('/logout','POST',{}, {...sessions.e,csrf:''}),403,"Recarga la página e inicia sesión de nuevo.");
 
});
