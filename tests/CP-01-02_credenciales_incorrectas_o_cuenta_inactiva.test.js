// CP-01-02 — Credenciales incorrectas o cuenta inactiva
// Tipo: API/SQLite | CA2
// Datos y acción: Interna. Probar: 000900003 con Incorrect1; 000999999 con 12345678; 000900004 desactivado con 12345678.
// Resultado esperado: En los tres casos: «ID o contraseña incorrectos.» No se inicia sesión.

import {caso, eq, one, db, roles, login, errorExacto} from './soporte/servidor.js';

caso("CP-01-02","Credenciales incorrectas o cuenta inactiva",async()=>{
  db.prepare('UPDATE usuarios SET activo=0 WHERE codigo=?').run(roles.o);for(const [u,k] of [['000900003','Incorrect1'],['000999999','12345678'],['000900004','12345678']]){const x=await errorExacto(login(u,k),401,'ID o contraseña incorrectos.');eq(x.cookie,null)}
  eq(one('SELECT COUNT(*) n FROM sesiones').n,0);
});
