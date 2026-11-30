// CP-01-05 — Límite de intentos fallidos
// Tipo: API/SQLite | CA2; protección por IP
// Datos y acción: Interna. Realizar 12 intentos con 000900003 e Incorrect1 desde la misma IP. Probar 12345678; simular el paso de 10 minutos y repetir.
// Resultado esperado: 12 rechazos: «ID o contraseña incorrectos.» Siguiente intento: «Muchos intentos. Intenta nuevamente en unos minutos.» Tras vencer el plazo, ingresa con clave correcta.

import {caso, eq, ok, login, avanzarTiempo} from './soporte/servidor.js';

caso("CP-01-05","Límite de intentos fallidos",async()=>{
 for(let i=0;i<12;i++){const x=await login('000900003','Incorrect1');eq(x.status,401);eq(x.data.error,'ID o contraseña incorrectos.');eq(x.cookie,null)}
 const x=await login('000900003');eq(x.status,429);eq(x.data.error,'Muchos intentos. Intenta nuevamente en unos minutos.');avanzarTiempo(600001);ok(await login('000900003'));
});
