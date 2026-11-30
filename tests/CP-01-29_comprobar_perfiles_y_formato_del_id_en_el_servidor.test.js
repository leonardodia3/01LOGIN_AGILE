// CP-01-29 — Comprobar perfiles y formato del ID en el servidor
// Tipo: API/SQLite | CA1, CA2, CA5
// Datos y acción: Interna. Probar los tres ID válidos con 12345678. Enviar alumno@upao.edu.pe, 900003, 00090003, 0009000030, 001900003, 00090000A, ID con espacio inicial 000900003, EST001 y 900003 numérico.
// Resultado esperado: Los ID válidos reciben su perfil; la respuesta no expone la contraseña guardada. Los inválidos: «ID o contraseña incorrectos.» No crean sesión.

import {caso, eq, one, ok, roles, login, call} from './soporte/servidor.js';

caso("CP-01-29","Comprobar perfiles y formato del ID en el servidor",async()=>{
 for(const [r,rol] of [['a','administrador'],['b','bibliotecario'],['e','estudiante']]){const x=ok(await call(r,'/me'));eq(x.data.usuario.rol,rol);eq(x.data.usuario.codigo,roles[r]);eq('clave' in x.data.usuario,false)}
 const n=one('SELECT COUNT(*) n FROM sesiones').n;for(const invalido of ['alumno@upao.edu.pe','900003','00090003','0009000030','001900003','00090000A',' 000900003','EST001',900003]){const x=await login(invalido);eq(x.status,401);eq(x.data.error,'ID o contraseña incorrectos.');eq(x.cookie,null)}eq(one('SELECT COUNT(*) n FROM sesiones').n,n);
});
