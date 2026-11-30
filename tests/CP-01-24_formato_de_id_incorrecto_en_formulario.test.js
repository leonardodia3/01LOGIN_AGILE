// CP-01-24 — Formato de ID incorrecto en formulario
// Tipo: WEB/Chromium | CA2
// Datos y acción: Pantalla: ID: 00090000A. Contraseña: 12345678. Pulsar «Ingresar al sistema».
// Resultado esperado: Aparece «El ID debe tener 9 dígitos y comenzar con 000.» No ingresa.

import {caso, login, visible} from './soporte/navegador.js';

caso("CP-01-24","Formato de ID incorrecto en formulario",async(p,nueva)=>{await login(p,'00090000A');await visible(p.getByText('El ID debe tener 9 dígitos y comenzar con 000.',{exact:true}));await visible(p.getByRole('heading',{name:'Ingresa a tu biblioteca'}));});
