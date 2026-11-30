// CP-01-25 — Ingresar después de tres errores
// Tipo: WEB/Chromium | CA2
// Datos y acción: Pantalla: Probar 000900003 con Incorrect1 tres veces. Luego ingresar con 12345678.
// Resultado esperado: Tres avisos: «ID o contraseña incorrectos.» Con la clave correcta se abre «Mi biblioteca».

import {caso, assert, login, visible} from './soporte/navegador.js';

caso("CP-01-25","Ingresar después de tres errores",async(p)=>{for(let i=0;i<3;i++){const respuesta=p.waitForResponse(r=>r.url().endsWith('/api/login')&&r.request().method()==='POST');await login(p,'000900003','Incorrect1');assert.equal((await respuesta).status(),401);await visible(p.getByText('ID o contraseña incorrectos.',{exact:true}));}await login(p,'000900003');await visible(p.getByRole('heading',{name:'Panel de estudiante',exact:true}));await visible(p.getByText('Mi biblioteca',{exact:true}));});
