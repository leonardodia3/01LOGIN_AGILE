// CP-01-22 — Contraseña incorrecta en pantalla
// Tipo: WEB/Chromium | CA2
// Datos y acción: Pantalla: Escribir 000900003 e Incorrect1 y pulsar «Ingresar al sistema».
// Resultado esperado: Se muestra «ID o contraseña incorrectos.» y no ingresa.

import {caso, assert, login, visible} from './soporte/navegador.js';

caso("CP-01-22","Contraseña incorrecta en pantalla", async(p,nueva)=>{
 await login(p,'000900003','Incorrect1');await visible(p.getByText('ID o contraseña incorrectos.',{exact:true}));await visible(p.getByRole('heading',{name:'Ingresa a tu biblioteca'}));assert.equal(await p.locator('nav').count(),0);
});
