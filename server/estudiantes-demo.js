// Cuentas ficticias locales; las pruebas siguen usando las cuatro cuentas base.
import {uno,ejecutar,transaccion} from './db.js';
import {cifrar} from './util.js';
export function inicioLocalDemo(env=process.env){return !env.DB_PATH&&!env.CI&&env.NODE_ENV!=='production'&&env.NODE_ENV!=='test'&&env.COOKIE_SECURE!=='1';}
export function agregarEstudiantesDemo(){return transaccion(()=>{
 const base=[['000900001','administrador','crojass901@example.invalid'],['000900002','bibliotecario','ltorresv902@example.invalid'],['000900003','estudiante','mgarciar903@example.invalid'],['000900004','estudiante','vcastrol904@example.invalid']];
 if(!base.every(([codigo,rol,correo])=>uno('SELECT id FROM usuarios WHERE codigo=? AND rol=? AND correo=?',codigo,rol,correo)))return 0;
 const carrera=uno('SELECT id FROM carreras WHERE nombre=?','Ingeniería de Sistemas e Inteligencia Artificial');if(!carrera)return 0;
 let nuevas=0;
 for(const [codigo,nombres,apellidos,correo,ciclo,activo] of [['000900005','Mateo','Salazar Ponce','msalazarp905@example.invalid',3,1],['000900006','Camila','Rivas León','crivasl906@example.invalid',6,0]]){
   const previo=uno('SELECT rol,correo FROM usuarios WHERE codigo=?',codigo);
   if(previo){if(previo.rol!=='estudiante'||previo.correo!==correo)throw Error('ID ocupado: '+codigo);continue;}
   if(uno('SELECT id FROM usuarios WHERE correo=?',correo))throw Error('Correo ocupado: '+correo);
   ejecutar("INSERT INTO usuarios(codigo,nombres,apellidos,correo,clave,rol,carrera_id,ciclo,activo,vigente) VALUES(?,?,?,?,?,'estudiante',?,?,?,1)",codigo,nombres,apellidos,correo,cifrar('12345678'),carrera.id,ciclo,activo);nuevas++;
 }return nuevas;
});}
