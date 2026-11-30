// CP-01-03 — Campos vacíos
// Tipo: API/SQLite | CA2
// Datos y acción: Interna. Probar ID vacío con 12345678; luego 000900003 con contraseña vacía.
// Resultado esperado: ID vacío: «Escribe tu ID de usuario.» Contraseña vacía: «ID o contraseña incorrectos.» No se inicia sesión.

import {caso, eq, one, login} from './soporte/servidor.js';

caso("CP-01-03","Campos vacíos",async()=>{
  for(const [u,k,s] of [['','12345678',400],['000900003','',401]]){let x=await login(u,k);eq(x.status,s);eq(x.data.error,s===400?"Escribe tu ID de usuario.":"ID o contraseña incorrectos.");eq(x.cookie,null)}
  eq(one('SELECT COUNT(*) n FROM sesiones').n,0);
});
