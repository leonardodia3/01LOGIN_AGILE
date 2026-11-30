// CP-01-26 — Contraseña corta en formulario
// Tipo: WEB/Chromium | CA2
// Datos y acción: Pantalla: Escribir ID 000900003 y clave Abc1234 (7 caracteres); pulsar Ingresar al sistema.
// Resultado esperado: «La contraseña debe tener entre 8 y 10 caracteres.»; no se permite el ingreso.

import {caso, visible} from './soporte/navegador.js';

caso("CP-01-26","Contraseña corta en formulario",async(p,nueva)=>{await p.getByPlaceholder('Ingresa tu ID').fill('000900003');await p.getByPlaceholder('Tu contraseña').pressSequentially('Abc1234');await p.getByRole('button',{name:'Ingresar al sistema'}).click();await visible(p.getByText('La contraseña debe tener entre 8 y 10 caracteres.',{exact:true}));await visible(p.getByRole('heading',{name:'Ingresa a tu biblioteca'}));});
