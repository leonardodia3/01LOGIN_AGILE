// CP-01-07 — Contraseña enmascarada y alternancia voluntaria
// Tipo: WEB/Chromium | Ejemplo docente / interfaz
// Datos y acción: Pantalla: Escribir 12345678 y pulsar dos veces el icono del ojo.
// Resultado esperado: La contraseña está oculta. El primer clic muestra 12345678; el segundo la oculta.

import {caso, assert, pass} from './soporte/navegador.js';

caso("CP-01-07","Contraseña enmascarada y alternancia voluntaria",async(p)=>{const input=p.getByPlaceholder('Tu contraseña');await input.fill(pass);assert.equal(await input.getAttribute('type'),'password');await p.getByRole('button',{name:'Mostrar contraseña'}).click();assert.equal(await input.getAttribute('type'),'text');assert.equal(await input.inputValue(),pass);await p.getByRole('button',{name:'Mostrar contraseña'}).click();assert.equal(await input.getAttribute('type'),'password');});
