# Índice vigente de casos — HU-01

29 CP principales, cada uno en su archivo dentro de `tests/`: 18 API y 11 Chromium. Las 15 pruebas complementarias no cuentan como CP.

| CP | Criterios | Riesgos | Título exacto | Archivo |
|---|---|---|---|---|
| CP-01-01 | CA1, CA4 | R-04,R-02 | Ingresar con las cuentas de los tres roles | [tests/CP-01-01_ingresar_con_las_cuentas_de_los_tres_roles.test.js:8](../tests/CP-01-01_ingresar_con_las_cuentas_de_los_tres_roles.test.js#L8) |
| CP-01-02 | CA2 | R-04,R-02 | Credenciales incorrectas o cuenta inactiva | [tests/CP-01-02_credenciales_incorrectas_o_cuenta_inactiva.test.js:8](../tests/CP-01-02_credenciales_incorrectas_o_cuenta_inactiva.test.js#L8) |
| CP-01-03 | CA2 | R-04,R-02 | Campos vacíos | [tests/CP-01-03_campos_vacios.test.js:8](../tests/CP-01-03_campos_vacios.test.js#L8) |
| CP-01-04 | CA3, CA4 | R-04,R-02 | Permisos y cierre de sesión | [tests/CP-01-04_permisos_y_cierre_de_sesion.test.js:8](../tests/CP-01-04_permisos_y_cierre_de_sesion.test.js#L8) |
| CP-01-05 | CA2; protección por IP | R-04,R-02 | Límite de intentos fallidos | [tests/CP-01-05_limite_de_intentos_fallidos.test.js:8](../tests/CP-01-05_limite_de_intentos_fallidos.test.js#L8) |
| CP-01-06 | CA4, CA5 | R-04,R-02 | Caducidad y hash de credenciales | [tests/CP-01-06_caducidad_y_hash_de_credenciales.test.js:8](../tests/CP-01-06_caducidad_y_hash_de_credenciales.test.js#L8) |
| CP-01-07 | Ejemplo docente / interfaz | R-04,R-02 | Contraseña enmascarada y alternancia voluntaria | [tests/CP-01-07_contrasena_enmascarada_y_alternancia_voluntaria.test.js:8](../tests/CP-01-07_contrasena_enmascarada_y_alternancia_voluntaria.test.js#L8) |
| CP-01-08 | Ejemplo docente / interfaz | R-04,R-02 | Campos obligatorios en pantalla | [tests/CP-01-08_campos_obligatorios_en_pantalla.test.js:8](../tests/CP-01-08_campos_obligatorios_en_pantalla.test.js#L8) |
| CP-01-09 | CA2 | R-04,R-02 | ID vacío enviado al servidor | [tests/CP-01-09_id_vacio_enviado_al_servidor.test.js:8](../tests/CP-01-09_id_vacio_enviado_al_servidor.test.js#L8) |
| CP-01-10 | CA2 | R-04,R-02 | Contraseña vacía | [tests/CP-01-10_contrasena_vacia.test.js:8](../tests/CP-01-10_contrasena_vacia.test.js#L8) |
| CP-01-11 | CA2 | R-04,R-02 | ID inexistente | [tests/CP-01-11_id_inexistente.test.js:8](../tests/CP-01-11_id_inexistente.test.js#L8) |
| CP-01-12 | CA2 | R-04,R-02 | ID sin ceros iniciales | [tests/CP-01-12_id_sin_ceros_iniciales.test.js:8](../tests/CP-01-12_id_sin_ceros_iniciales.test.js#L8) |
| CP-01-13 | CA2 | R-04,R-02 | ID con letras | [tests/CP-01-13_id_con_letras.test.js:8](../tests/CP-01-13_id_con_letras.test.js#L8) |
| CP-01-14 | CA2 | R-04,R-02 | ID numérico en lugar de texto | [tests/CP-01-14_id_numerico_en_lugar_de_texto.test.js:8](../tests/CP-01-14_id_numerico_en_lugar_de_texto.test.js#L8) |
| CP-01-15 | CA2 | R-04,R-02 | Cuenta académica antigua | [tests/CP-01-15_cuenta_academica_antigua.test.js:8](../tests/CP-01-15_cuenta_academica_antigua.test.js#L8) |
| CP-01-16 | CA3, CA4 | R-04,R-02 | Perfil sin sesión | [tests/CP-01-16_perfil_sin_sesion.test.js:8](../tests/CP-01-16_perfil_sin_sesion.test.js#L8) |
| CP-01-17 | CA3, CA4 | R-04,R-02 | Sesión caducada | [tests/CP-01-17_sesion_caducada.test.js:8](../tests/CP-01-17_sesion_caducada.test.js#L8) |
| CP-01-18 | CA3, CA4 | R-04,R-02 | Petición sin token CSRF | [tests/CP-01-18_peticion_sin_token_csrf.test.js:8](../tests/CP-01-18_peticion_sin_token_csrf.test.js#L8) |
| CP-01-19 | CA2; protección por IP | R-04,R-02 | Mensaje de bloqueo por exceso de intentos | [tests/CP-01-19_mensaje_de_bloqueo_por_exceso_de_intentos.test.js:8](../tests/CP-01-19_mensaje_de_bloqueo_por_exceso_de_intentos.test.js#L8) |
| CP-01-20 | CA2 | R-04,R-02 | ID obligatorio en formulario | [tests/CP-01-20_id_obligatorio_en_formulario.test.js:8](../tests/CP-01-20_id_obligatorio_en_formulario.test.js#L8) |
| CP-01-21 | CA2 | R-04,R-02 | Contraseña obligatoria en formulario | [tests/CP-01-21_contrasena_obligatoria_en_formulario.test.js:8](../tests/CP-01-21_contrasena_obligatoria_en_formulario.test.js#L8) |
| CP-01-22 | CA2 | R-04,R-02 | Contraseña incorrecta en pantalla | [tests/CP-01-22_contrasena_incorrecta_en_pantalla.test.js:8](../tests/CP-01-22_contrasena_incorrecta_en_pantalla.test.js#L8) |
| CP-01-23 | CA2 | R-04,R-02 | Ambos campos vacíos: mensaje visible | [tests/CP-01-23_ambos_campos_vacios_mensaje_visible.test.js:8](../tests/CP-01-23_ambos_campos_vacios_mensaje_visible.test.js#L8) |
| CP-01-24 | CA2 | R-04,R-02 | Formato de ID incorrecto en formulario | [tests/CP-01-24_formato_de_id_incorrecto_en_formulario.test.js:8](../tests/CP-01-24_formato_de_id_incorrecto_en_formulario.test.js#L8) |
| CP-01-25 | CA2 | R-04,R-02 | Ingresar después de tres errores | [tests/CP-01-25_ingresar_despues_de_tres_errores.test.js:8](../tests/CP-01-25_ingresar_despues_de_tres_errores.test.js#L8) |
| CP-01-26 | CA2 | R-04,R-02 | Contraseña corta en formulario | [tests/CP-01-26_contrasena_corta_en_formulario.test.js:8](../tests/CP-01-26_contrasena_corta_en_formulario.test.js#L8) |
| CP-01-27 | CA3, CA4 | R-04,R-02 | Sesión existente de una cuenta inactiva | [tests/CP-01-27_sesion_existente_de_una_cuenta_inactiva.test.js:8](../tests/CP-01-27_sesion_existente_de_una_cuenta_inactiva.test.js#L8) |
| CP-01-28 | CA2 | R-04,R-02 | Intentar escribir un correo en el ID | [tests/CP-01-28_intentar_escribir_un_correo_en_el_id.test.js:8](../tests/CP-01-28_intentar_escribir_un_correo_en_el_id.test.js#L8) |
| CP-01-29 | CA1, CA2, CA5 | R-04,R-02 | Comprobar perfiles y formato del ID en el servidor | [tests/CP-01-29_comprobar_perfiles_y_formato_del_id_en_el_servidor.test.js:8](../tests/CP-01-29_comprobar_perfiles_y_formato_del_id_en_el_servidor.test.js#L8) |
