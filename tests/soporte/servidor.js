// Preparación común: servidor y SQLite temporal por archivo. No contiene CP.
import {test,after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const dir=mkdtempSync(join(tmpdir(),'upao-casos-'));
const dbPath=join(dir,'qa.sqlite');
process.env.DB_PATH=dbPath;
const {db}=await import('../../server/db.js');
const {crearApp}=await import('../../server/app.js');
const {verificar}=await import('../../server/util.js');
const eq=assert.equal,neq=assert.notEqual;
const one=(sql,...args)=>db.prepare(sql).get(...args);
let base,sessions,tiempo;
const roles={a:'000900001',b:'000900002',e:'000900003',o:'000900004'};
function ok(x){eq(x.status,200,JSON.stringify(x.data));return x;}
function reset(){db.exec('DELETE FROM sesiones; DELETE FROM usuarios; DELETE FROM carreras; DELETE FROM sqlite_sequence;');}
async function http(path,method='GET',body,sess,raw=false){
 const r=await fetch(base+'/api'+path,{method,headers:{'Content-Type':'application/json',...(sess?{Cookie:sess.cookie,'X-CSRF-Token':sess.csrf}:{})},...(body!==undefined?{body:JSON.stringify(body)}:{})});
 const data=raw?Buffer.from(await r.arrayBuffer()):await r.json();
 if(!r.ok&&!raw&&typeof data.error==='string')console.log('Mensaje obtenido (HTTP '+r.status+'): '+data.error);
 return {status:r.status,data,cookie:r.headers.get('set-cookie')};
}
async function login(usuario,clave='12345678'){return http('/login','POST',{usuario,clave});}
async function call(role,path,method='GET',body,raw=false){
 if(!sessions[role]){const x=ok(await login(roles[role]));sessions[role]={cookie:x.cookie.split(';')[0],csrf:x.data.csrf};}
 return http(path,method,body,sessions[role],raw);
}
function caso(id,title,fn){test(`${id} | ${title}`,{concurrency:false,timeout:20000},async()=>{
 reset();sessions={};tiempo=Date.now();let srv;
 try {srv=crearApp({reloj:()=>tiempo}).listen(0,'127.0.0.1');await new Promise((resolve,reject)=>{srv.once('listening',resolve);srv.once('error',reject)});base='http://127.0.0.1:'+srv.address().port;await fn();}
 finally {if(srv){srv.closeAllConnections?.();await new Promise(resolve=>srv.close(resolve));}}
});}
after(()=>{db.close();rmSync(dir,{recursive:true,force:true});});

const count=table=>one(`SELECT COUNT(*) AS n FROM ${table}`).n;
async function errorExacto(p,estado,mensaje){const x=await p;eq(x.status,estado,JSON.stringify(x.data));eq(x.data.error,mensaje);return x;}

function avanzarTiempo(ms){tiempo+=ms;}
export {caso,assert,eq,neq,one,ok,db,roles,login,call,http,sessions,count,errorExacto,verificar,avanzarTiempo};
