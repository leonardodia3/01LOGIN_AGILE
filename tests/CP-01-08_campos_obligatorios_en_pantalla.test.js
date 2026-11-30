// CP-01-08 — Campos obligatorios en pantalla
// Tipo: WEB/Chromium | Ejemplo docente / interfaz
// Datos y acción: Pantalla: Dejar ambos campos vacíos y pulsar «Ingresar al sistema».
// Resultado esperado: Aparece «Campos incompletos.» No ingresa.

import {caso, assert, login, visible} from './soporte/navegador.js';

caso("CP-01-08","Campos obligatorios en pantalla",async(p)=>{let enviados=0;p.on('request',r=>{if(r.url().endsWith('/api/login'))enviados++});await p.getByRole('button',{name:'Ingresar al sistema'}).click();await visible(p.getByText('Campos incompletos.',{exact:true}));await visible(p.getByRole('heading',{name:'Ingresa a tu biblioteca'}));assert.equal(enviados,0);});
