# Biblioteca UPAO — LOGIN_AGILE | HU-01

Primera entrega incremental: solo autenticación, permisos por rol y cierre de sesión. No contiene la gestión del padrón, el catálogo ni los préstamos. Los usuarios son ficticios; solo laboratorio local, nunca usar estas credenciales en un servicio público.

## Arranque en Windows (Node 24.15.0 o superior dentro de la versión 24)

```powershell
npm.cmd ci
npm.cmd run build
npm.cmd start
```

Abrir http://localhost:3000. Las seis cuentas se crean automáticamente en una instalación local nueva. Las cuentas existentes no se sobrescriben. Las pruebas usan cuatro cuentas base y una base temporal; no tocan tus datos. Si se usa DB_PATH explícito, CI o producción, no se agregan las dos cuentas locales adicionales.

| Perfil | ID | Contraseña inicial | Estado inicial |
|---|---|---|---|
| Administrador | 000900001 | 12345678 | Activo |
| Bibliotecario | 000900002 | 12345678 | Activo |
| Estudiante 1 | 000900003 | 12345678 | Activo |
| Estudiante 2 | 000900004 | 12345678 | Activo |
| Mateo Salazar Ponce | 000900005 | 12345678 | Activo |
| Camila Rivas León | 000900006 | 12345678 | Inactivo |

## Validación completa (antes de subir a GitHub)

```powershell
npm.cmd ci
npm.cmd ci --prefix navegador
node navegador/node_modules/playwright-core/cli.js install chromium
npm.cmd run release:verify
```

- 18 CP de servidor + 14 pruebas unitarias = 32 pruebas de servidor.
- 11 CP de navegador + 1 prueba WEB complementaria = 12 pruebas de navegador.
- Total: **29 CP principales + 15 complementarias = 44 pruebas**. El smoke test es una comprobación adicional del arranque, no un CP.
- El resultado agregado de CP se genera en `evidencias/trazabilidad-todos.csv`, y los reportes HTML/JUnit en `evidencias/`. Un caso omitido, fallido o ausente impide aprobar la trazabilidad. No se declara 29/29 hasta ejecutar ambos grupos.
- `npm.cmd run test:report` ejecuta servidor y genera reporte; `npm.cmd run test:e2e` ejecuta Chromium; `npm.cmd run test:cp` combina los reportes actuales. Para evitar reportes antiguos, ejecutar `release:verify`.
- `npm.cmd run test:ubicar -- CP-01-09` indica archivo y línea; `npm.cmd run test:caso -- CP-01-09` ejecuta el caso. Las respuestas de error del servidor imprimen el mensaje realmente recibido; las comprobaciones de texto visible del navegador también lo imprimen.
- Opcional, navegador visible: `$env:BROWSER_VISIBLE="1"`; luego ejecutar el CP. Para Edge instalado, `$env:BROWSER_CHANNEL="msedge"`.

## Índice de los 29 CP (un archivo por caso)

Todos los CP están directamente dentro de `tests/`. Cada archivo comienza con el ID, título, datos/acción y resultado esperado. Los archivos de `tests/soporte/` solo preparan el entorno; no son casos de prueba. `navegador/` contiene únicamente las dependencias de Playwright.

| Caso | Qué comprueba | Tipo | Código |
|---|---|---|---|
| CP-01-01 | Ingresar con las cuentas de los tres roles | WEB/Chromium | [Abrir test](tests/CP-01-01_ingresar_con_las_cuentas_de_los_tres_roles.test.js#L8) |
| CP-01-02 | Credenciales incorrectas o cuenta inactiva | API/SQLite | [Abrir test](tests/CP-01-02_credenciales_incorrectas_o_cuenta_inactiva.test.js#L8) |
| CP-01-03 | Campos vacíos | API/SQLite | [Abrir test](tests/CP-01-03_campos_vacios.test.js#L8) |
| CP-01-04 | Permisos y cierre de sesión | API/SQLite | [Abrir test](tests/CP-01-04_permisos_y_cierre_de_sesion.test.js#L8) |
| CP-01-05 | Límite de intentos fallidos | API/SQLite | [Abrir test](tests/CP-01-05_limite_de_intentos_fallidos.test.js#L8) |
| CP-01-06 | Caducidad y hash de credenciales | API/SQLite | [Abrir test](tests/CP-01-06_caducidad_y_hash_de_credenciales.test.js#L8) |
| CP-01-07 | Contraseña enmascarada y alternancia voluntaria | WEB/Chromium | [Abrir test](tests/CP-01-07_contrasena_enmascarada_y_alternancia_voluntaria.test.js#L8) |
| CP-01-08 | Campos obligatorios en pantalla | WEB/Chromium | [Abrir test](tests/CP-01-08_campos_obligatorios_en_pantalla.test.js#L8) |
| CP-01-09 | ID vacío enviado al servidor | API/SQLite | [Abrir test](tests/CP-01-09_id_vacio_enviado_al_servidor.test.js#L8) |
| CP-01-10 | Contraseña vacía | API/SQLite | [Abrir test](tests/CP-01-10_contrasena_vacia.test.js#L8) |
| CP-01-11 | ID inexistente | API/SQLite | [Abrir test](tests/CP-01-11_id_inexistente.test.js#L8) |
| CP-01-12 | ID sin ceros iniciales | API/SQLite | [Abrir test](tests/CP-01-12_id_sin_ceros_iniciales.test.js#L8) |
| CP-01-13 | ID con letras | API/SQLite | [Abrir test](tests/CP-01-13_id_con_letras.test.js#L8) |
| CP-01-14 | ID numérico en lugar de texto | API/SQLite | [Abrir test](tests/CP-01-14_id_numerico_en_lugar_de_texto.test.js#L8) |
| CP-01-15 | Cuenta académica antigua | API/SQLite | [Abrir test](tests/CP-01-15_cuenta_academica_antigua.test.js#L8) |
| CP-01-16 | Perfil sin sesión | API/SQLite | [Abrir test](tests/CP-01-16_perfil_sin_sesion.test.js#L8) |
| CP-01-17 | Sesión caducada | API/SQLite | [Abrir test](tests/CP-01-17_sesion_caducada.test.js#L8) |
| CP-01-18 | Petición sin token CSRF | API/SQLite | [Abrir test](tests/CP-01-18_peticion_sin_token_csrf.test.js#L8) |
| CP-01-19 | Mensaje de bloqueo por exceso de intentos | API/SQLite | [Abrir test](tests/CP-01-19_mensaje_de_bloqueo_por_exceso_de_intentos.test.js#L8) |
| CP-01-20 | ID obligatorio en formulario | WEB/Chromium | [Abrir test](tests/CP-01-20_id_obligatorio_en_formulario.test.js#L8) |
| CP-01-21 | Contraseña obligatoria en formulario | WEB/Chromium | [Abrir test](tests/CP-01-21_contrasena_obligatoria_en_formulario.test.js#L8) |
| CP-01-22 | Contraseña incorrecta en pantalla | WEB/Chromium | [Abrir test](tests/CP-01-22_contrasena_incorrecta_en_pantalla.test.js#L8) |
| CP-01-23 | Ambos campos vacíos: mensaje visible | WEB/Chromium | [Abrir test](tests/CP-01-23_ambos_campos_vacios_mensaje_visible.test.js#L8) |
| CP-01-24 | Formato de ID incorrecto en formulario | WEB/Chromium | [Abrir test](tests/CP-01-24_formato_de_id_incorrecto_en_formulario.test.js#L8) |
| CP-01-25 | Ingresar después de tres errores | WEB/Chromium | [Abrir test](tests/CP-01-25_ingresar_despues_de_tres_errores.test.js#L8) |
| CP-01-26 | Contraseña corta en formulario | WEB/Chromium | [Abrir test](tests/CP-01-26_contrasena_corta_en_formulario.test.js#L8) |
| CP-01-27 | Sesión existente de una cuenta inactiva | API/SQLite | [Abrir test](tests/CP-01-27_sesion_existente_de_una_cuenta_inactiva.test.js#L8) |
| CP-01-28 | Intentar escribir un correo en el ID | WEB/Chromium | [Abrir test](tests/CP-01-28_intentar_escribir_un_correo_en_el_id.test.js#L8) |
| CP-01-29 | Comprobar perfiles y formato del ID en el servidor | API/SQLite | [Abrir test](tests/CP-01-29_comprobar_perfiles_y_formato_del_id_en_el_servidor.test.js#L8) |

### Pruebas complementarias (no son CP del Word)

`tests/unitarias.test.js`: UT-01 a UT-14. `tests/WEB-02_credenciales_incorrectas.test.js`: una prueba adicional de navegador.

Para ejecutar exactamente los 29 CP (sin complementarias), tras instalar dependencias y Chromium y compilar: `npm.cmd run test:principales`. Genera `evidencias/principales.xml`, `.html`, `.txt` y `trazabilidad-todos.csv`. `npm.cmd run release:verify` ejecuta también las 15 complementarias y verifica el arranque.

## Diferencia entre código funcional y código de prueba

- `server/auth.js`: validación de credenciales, permisos y sesiones. Ejemplo: genera el mensaje de rechazo de CP-01-02 y CP-01-11.
- `src/main.jsx`: formulario, validación de campos y mensajes visibles. Ejemplo: CP-01-20 y CP-01-22.
- `tests/CP-*.test.js`: cada archivo contiene la comprobación automatizada real de un CP. La función `caso()` registra una prueba de `node:test`; los soportes compartidos preparan el servidor o el navegador sin duplicar casos.

## Alcance y DevOps

- [HU-01 y sus casos](docs/HU-01.md), [índice](docs/INDICE_PRUEBAS.md), [estado actual](docs/ESTADO_REVISION.md).
- CP-01-04 verifica el permiso del futuro endpoint de libros, sin implementar un catálogo: el estudiante recibe 403 y el bibliotecario 404 (aún no implementado). El registro real se agrega en HU-03.
- Se conserva el límite de 12 fallos por IP en 10 minutos. No hay bloqueo de 30 minutos por ID.
- GitHub Actions ejecuta las 44 pruebas, comprueba los 29 CP, construye el artefacto y realiza smoke test aislado. El despliegue persistente de QA es opcional, requiere configuración y secretos: [guía](docs/DESPLIEGUE_QA.md). No se habilita por defecto.
- No se incluyen bases SQLite, node_modules ni evidencias antiguas que puedan confundirse con una ejecución de esta versión.
