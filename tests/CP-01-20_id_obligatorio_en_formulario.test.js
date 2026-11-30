// CP-01-20 — ID obligatorio en formulario
// Tipo: WEB/Chromium | CA2
// Datos y acción: Pantalla: Dejar el ID vacío, escribir 12345678 y pulsar «Ingresar al sistema».
// Resultado esperado: Aparece «Campos incompletos.» No ingresa.

import {caso, assert, visible, pass} from './soporte/navegador.js';

caso("CP-01-20","ID obligatorio en formulario", async(p,nueva)=>{
 await p.getByPlaceholder('Tu contraseña').fill(pass);await p.getByRole('button',{name:'Ingresar al sistema'}).click();await visible(p.getByText('Campos incompletos.',{exact:true}));assert.equal(await p.getByPlaceholder('Ingresa tu ID').evaluate(e=>e.validity.valueMissing),true);await visible(p.getByRole('heading',{name:'Ingresa a tu biblioteca'}));
});
