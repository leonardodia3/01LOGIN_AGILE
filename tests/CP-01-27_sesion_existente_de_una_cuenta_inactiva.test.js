// CP-01-27 — Sesión existente de una cuenta inactiva
// Tipo: API/SQLite | CA3, CA4
// Datos y acción: Interna. Iniciar sesión como 000900003. En la base de prueba, desactivar la cuenta sin cerrar la sesión y consultar el perfil.
// Resultado esperado: Servidor: «La cuenta no está activa.» y no entrega datos del perfil.

import {caso, eq, db, call, errorExacto} from './soporte/servidor.js';

caso("CP-01-27","Sesión existente de una cuenta inactiva",async()=>{await call("e","/me");db.prepare("UPDATE usuarios SET activo=0 WHERE id=3").run();const x=await errorExacto(call("e","/me"),401,"La cuenta no está activa.");eq(x.data.usuario,undefined);});
