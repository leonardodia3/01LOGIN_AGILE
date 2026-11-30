// CP-01-21 — Contraseña obligatoria en formulario
// Tipo: WEB/Chromium | CA2
// Datos y acción: Pantalla: Escribir 000900003, dejar la contraseña vacía y pulsar «Ingresar al sistema».
// Resultado esperado: Aparece «Campos incompletos.» No ingresa.

import {caso, assert, visible} from './soporte/navegador.js';

caso("CP-01-21","Contraseña obligatoria en formulario", async(p,nueva)=>{
 await p.getByPlaceholder('Ingresa tu ID').fill('000900003');await p.getByRole('button',{name:'Ingresar al sistema'}).click();await visible(p.getByText('Campos incompletos.',{exact:true}));assert.equal(await p.getByPlaceholder('Tu contraseña').evaluate(e=>e.validity.valueMissing),true);await visible(p.getByRole('heading',{name:'Ingresa a tu biblioteca'}));
});
