// CP-01-19 — Mensaje de bloqueo por exceso de intentos
// Tipo: API/SQLite | CA2; protección por IP
// Datos y acción: Interna. Probar 12 ID inexistentes (000999900 a 000999911) con Incorrect1 desde la misma IP en menos de 10 minutos. Luego 000900003 con 12345678.
// Resultado esperado: Los 12 intentos: «ID o contraseña incorrectos.» El siguiente: «Muchos intentos. Intenta nuevamente en unos minutos.»

import {caso, login, errorExacto} from './soporte/servidor.js';

caso("CP-01-19","Mensaje de bloqueo por exceso de intentos", async()=>{
 for(let i=0;i<12;i++)await errorExacto(login('000999'+String(900+i).slice(-3),'Incorrect1'),401,'ID o contraseña incorrectos.');
 await errorExacto(login('000900003'),429,"Muchos intentos. Intenta nuevamente en unos minutos.");
 
});
