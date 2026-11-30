// WEB-02 — Prueba complementaria de rechazo de credenciales en pantalla. No es un CP del Word.
import {caso,assert,login,visible,pass} from './soporte/navegador.js';

caso('WEB-02','Rechazar credenciales incorrectas',async(p)=>{await login(p,'000900003','Incorrect1');await visible(p.getByText('ID o contraseña incorrectos.',{exact:true}));assert.equal(await p.locator('nav').count(),0);});
