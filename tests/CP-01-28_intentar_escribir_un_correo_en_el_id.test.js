// CP-01-28 — Intentar escribir un correo en el ID
// Tipo: WEB/Chromium | CA2
// Datos y acción: Pantalla: Escribir alumno@upao.edu.pe en el ID, luego 12345678 en contraseña y pulsar «Ingresar al sistema».
// Resultado esperado: Solo se escribe «alumno@up» (9 caracteres). Aparece «El ID debe tener 9 dígitos y comenzar con 000.» No ingresa.

import {caso, assert, login, visible, pass} from './soporte/navegador.js';

caso("CP-01-28","Intentar escribir un correo en el ID",async(p)=>{const id=p.getByPlaceholder('Ingresa tu ID');await id.pressSequentially('alumno@upao.edu.pe');assert.equal(await id.inputValue(),'alumno@up');await p.getByPlaceholder('Tu contraseña').fill(pass);let enviados=0;p.on('request',r=>{if(r.url().endsWith('/api/login'))enviados++});await p.getByRole('button',{name:'Ingresar al sistema'}).click();await visible(p.getByText('El ID debe tener 9 dígitos y comenzar con 000.',{exact:true}));await visible(p.getByRole('heading',{name:'Ingresa a tu biblioteca'}));assert.equal(enviados,0);});
