// CP-01-01 — Ingresar con las cuentas de los tres roles
// Tipo: WEB/Chromium | CA1, CA4
// Datos y acción: Pantalla: Ingresar con ID y contraseña correctos: 000900001 (administrador), 000900002 (bibliotecario) y 000900003 (estudiante). Contraseña: 12345678. Pulsar «Ingresar al sistema» y luego «Cerrar sesión» en cada cuenta.
// Resultado esperado: Se carga la pantalla de acuerdo al perfil. Al cerrar sesión, se vuelve a «Ingresa a tu biblioteca».

import {caso, assert, login, visible} from './soporte/navegador.js';

caso("CP-01-01","Ingresar con las cuentas de los tres roles",async(p,nueva)=>{
 for(const [i,[code,rol]] of [['000900001','administrador'],['000900002','bibliotecario'],['000900003','estudiante']].entries()){
  const page=i===0?p:await nueva();await login(page,code);await visible(page.getByRole('heading',{name:'Panel de '+rol,exact:true}));await page.reload();await visible(page.getByRole('heading',{name:'Panel de '+rol,exact:true}));assert.equal(await page.locator('nav').count(),0);await page.getByRole('button',{name:'Cerrar sesión'}).click();await visible(page.getByRole('heading',{name:'Ingresa a tu biblioteca'}));
 }
});
