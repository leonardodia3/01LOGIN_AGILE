// Preparación común: Chromium, servidor y SQLite temporal. No contiene CP.
import {test, before, after} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require = createRequire(new URL('../../navegador/package.json',import.meta.url));
const {chromium}=require('playwright-core');
import {mkdtemp, rm, mkdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {createServer} from 'node:net';
import {spawn} from 'node:child_process';
import {once} from 'node:events';

let browser;
before(async()=>{
  const options = {headless:process.env.BROWSER_VISIBLE!=='1'};
  if(process.env.BROWSER_PATH) options.executablePath=process.env.BROWSER_PATH;
  else if(process.env.BROWSER_CHANNEL) options.channel=process.env.BROWSER_CHANNEL;
  browser=await chromium.launch(options);
});
after(async()=>{await browser?.close()});

const pause=ms=>new Promise(r=>setTimeout(r,ms));
const pass='12345678'; // Exclusivamente para cuentas de la base temporal.
async function login(page, codigo, clave=pass){
  await page.getByPlaceholder('Ingresa tu ID').fill(codigo);
  await page.getByPlaceholder('Tu contraseña').fill(clave);
  await page.getByRole('button',{name:'Ingresar al sistema'}).click();
}
async function visible(locator){await locator.waitFor({state:'visible'});assert.ok(await locator.isVisible());const texto=(await locator.textContent())?.trim();if(texto)console.log('Texto visible: '+texto);}
async function iniciarServidor(){
  const dir=await mkdtemp(join(tmpdir(),'upao-browser-'));
  const reservation=createServer();reservation.listen(0,'127.0.0.1');await once(reservation,'listening');
  const port=reservation.address().port;await new Promise(r=>reservation.close(r));
  const base=`http://127.0.0.1:${port}`;
  const child=spawn(process.execPath,['server/index.js'],{env:{...process.env,PORT:String(port),DB_PATH:join(dir,'pruebas.sqlite')},stdio:['ignore','pipe','pipe']});
  let log='';child.stdout.on('data',b=>log+=b);child.stderr.on('data',b=>log+=b);
  const closed=once(child,'close');
  const stop=async()=>{if(child.exitCode===null && child.signalCode===null)child.kill();await closed;await rm(dir,{recursive:true,force:true,maxRetries:5,retryDelay:200});};
  try{
    for(let i=0;i<100;i++){
      if(child.exitCode!==null)throw Error('Servidor terminó: '+log);
      try{if((await fetch(base,{signal:AbortSignal.timeout(1000)})).ok)return {base,stop};}catch{}
      await pause(200);
    }
    throw Error('No arrancó el servidor: '+log);
  }catch(e){await stop();throw e;}
}
function caso(id,titulo,fn){test(`${id} | ${titulo}`,{timeout:90000},async()=>{
  const srv=await iniciarServidor();const contexts=[];const pages=[];
  async function nuevaPagina(){const ctx=await browser.newContext({viewport:{width:1440,height:960}});contexts.push(ctx);const page=await ctx.newPage();pages.push(page);page.setDefaultTimeout(10000);await page.goto(srv.base);await visible(page.getByRole('heading',{name:'Ingresa a tu biblioteca'}));return page;}
  try{const page=await nuevaPagina();await fn(page,nuevaPagina);}
  catch(e){await mkdir('evidencias/capturas',{recursive:true});for(let i=0;i<pages.length;i++)await pages[i].screenshot({path:resolve('evidencias/capturas',`${id}-fallo-${i+1}.png`),fullPage:true}).catch(()=>{});throw e;}
  finally{try{for(const ctx of contexts)await ctx.close();}finally{await srv.stop();}}
});}

export {caso,assert,login,visible,pass};
