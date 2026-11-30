// CP-01-04 — Permisos y cierre de sesión
// Tipo: API/SQLite | CA3, CA4
// Datos y acción: Interna. Ingresar como 000900003, intentar registrar un libro, cerrar sesión y consultar el perfil.
// Resultado esperado: Registro: «No tienes permiso para hacer eso.» Perfil tras salir: «Tu sesión terminó. Ingresa de nuevo.»

import {caso, eq, ok, roles, call, errorExacto} from './soporte/servidor.js';

caso("CP-01-04","Permisos y cierre de sesión",async()=>{
  await errorExacto(call('e','/panel/administrador'),403,'No tienes permiso para hacer eso.');await errorExacto(call('e','/panel/bibliotecario'),403,'No tienes permiso para hacer eso.');ok(await call('e','/panel/estudiante'));await errorExacto(call('e','/libros','POST',{}),403,'No tienes permiso para hacer eso.');await errorExacto(call('b','/libros','POST',{}),404,'Operación no disponible.');eq((await call('e','/me?id=4')).data.usuario.codigo,roles.e);ok(await call('e','/logout','POST'));await errorExacto(call('e','/me'),401,'Tu sesión terminó. Ingresa de nuevo.');
});
