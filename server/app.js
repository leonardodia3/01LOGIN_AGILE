import express from 'express';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { datosIniciales } from './seed.js';
import { transaccion } from './db.js';
import { crearAuth } from './auth.js';
export function crearApp({reloj=Date.now}={}) {
  transaccion(datosIniciales);
  const app=express();
  app.disable('x-powered-by');
  app.get('/api/version',(_req,res)=>{let revision='local';try{revision=readFileSync('REVISION','utf8').trim()}catch{}res.set('Cache-Control','no-store').json({revision});});
  app.use(express.json({limit:'50kb'}));
  app.use((_req,res,next)=>{
    res.set('X-Content-Type-Options','nosniff');
    res.set('X-Frame-Options','DENY');
    res.set('Referrer-Policy','same-origin');
    next();
  });
  const {iniciar,autenticar,comprobarRol,perfil,salir}=crearAuth(reloj);
  function ruta(fn, privada=true, roles=null) {
    return (req,res,next) => {
      try {
        const ses = privada ? autenticar(req) : null;
        comprobarRol(ses,roles);
        const resultado = fn(ses, res, req);
        if (!res.headersSent) res.json(resultado ?? {ok:true});
      } catch(e) { next(e); }
    };
  }
  app.post('/api/login',ruta((_ses,res,req)=>iniciar(req,res),false));
  app.get('/api/me',ruta(perfil));
  app.post('/api/logout',ruta(salir));
  for(const rol of ['administrador','bibliotecario','estudiante']) {
    app.get('/api/panel/'+rol,ruta(({u})=>({rol:u.rol}),true,[rol]));
  }
  // CP-01-04: frontera de autorización del futuro catálogo; NO registra libros.
  app.post('/api/libros',ruta((_ses,res)=>res.status(404).json({error:'Operación no disponible.'}),true,['bibliotecario']));
  // No hay funciones de otros módulos en esta entrega.
  app.use('/api',(_req,res)=>res.status(404).json({error:'Operación no disponible.'}));
  // Archivos del frontend compilado. En desarrollo también se puede usar Vite.
  const dist=resolve('dist');
  if(existsSync(resolve(dist,'index.html'))){
    app.use(express.static(dist));
    app.get('/{*ruta}',(req,res)=>res.sendFile(resolve(dist,'index.html')));
  }
  app.use((err,_req,res,_next)=>{
    if(res.headersSent) return;
    const conocido=err.status || (String(err.message).includes('UNIQUE constraint')?409:0);
    if (!conocido || conocido >= 500) console.error('Problema en servidor:',err.message);
    res.status(conocido||500).json({error: conocido?err.message:'Ocurrió un problema inesperado en el servidor.'});
  });
  return app;
}
