// CP-01-23 — Ambos campos vacíos: mensaje visible
// Tipo: WEB/Chromium | CA2
// Datos y acción: Pantalla: Pulsar «Ingresar al sistema» sin completar los campos.
// Resultado esperado: Aparece «Campos incompletos.» No ingresa.

import {caso, visible} from './soporte/navegador.js';

caso("CP-01-23","Ambos campos vacíos: mensaje visible",async(p,nueva)=>{await p.getByRole('button',{name:'Ingresar al sistema'}).click();await visible(p.getByText('Campos incompletos.',{exact:true}));await visible(p.getByRole('heading',{name:'Ingresa a tu biblioteca'}));});
