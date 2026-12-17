# Seguimiento de chatenlugar

## Estado real al 13 de octubre de 2026

| Fase | Estado | Evidencia |
| --- | --- | --- |
| 1. Base fullstack y visual | Integrada | PR #1 fusionado en `main` (`b931b42`) |
| 2. Railway y PostgreSQL | Integrada y desplegada | PR #2 fusionado en `main` (`c233a3e`) |
| 3. React con API real | Integrada | PR #3 fusionado en `main` (`f8bb70f`) |
| 4. Navegación funcional | Integrada y completada | PR #4 y corrección de Colecciones en PR #12 fusionados en `main` |
| 5. Campañas y trabajo por turnos | Integrada | PR #5 fusionado en `main` (`2d9fce8`) |
| 6. Notificaciones | Integrada | PR #6 fusionado en `main` (`74b0eb2`) |
| 7. Comunidad y explorar | Integrada y desplegada | PR #7 fusionado en `main` (`24680e7`) |
| 8. Tienda y pedidos | Integrada y pagos Flow activos | PR #8 fusionado en `main` (`9d5efa9`) y PR #16 fusionado (`911f823`). Flow está configurado y desplegado en producción. |
| 9. Administración y reglas | Integrada y desplegada | PR #9 y ampliación administrativa PR #14 fusionados; autorización, auditoría y operaciones de campañas, productos y turnos disponibles. |
| 10. Pruebas, seguridad y publicación | Integrada y desplegada | PR #10 fusionado en `main` (`0bdbc78`); Railway `848d3923` exitoso |

## Despliegue actual

- Aplicación pública: `https://www.chatenlugar.cl` desde el 17 de diciembre de 2026 (ver "Dominio propio" al final). `chatenlugar.cl` sin `www` redirige ahí.
- Dominio interno de Railway, que sigue funcionando: `https://api-production-abc38.up.railway.app`
- Salud: `GET /api/health` responde `ok` con PostgreSQL conectado.
- El frontend compilado se sirve desde el mismo servicio y origen que la API.
- Credenciales y variables: administradas exclusivamente en Railway.

## Activación de Flow

- PR #16 fusionado: `https://github.com/Rennvvto/chatenlugar/pull/16` (`911f823`).
- Crea pagos en pesos chilenos, valida el monto y el pedido, y marca un pedido como pagado únicamente después de consultar la confirmación de Flow desde el servidor.
- Los callbacks duplicados no duplican pagos ni notificaciones; la creación de una sesión se bloquea por pedido para impedir cobros concurrentes.
- Variables protegidas configuradas en Railway: `FLOW_API_KEY`, `FLOW_SECRET_KEY`, `FLOW_ENV=production` y `PUBLIC_APP_URL=https://api-production-abc38.up.railway.app`.
- Ninguna credencial se incluye en este repositorio, commits ni archivos de configuración.

## Validaciones de esta activación

- Compilación React, validación sintáctica de la API y revisión de diff superadas antes de fusionar PR #16.
- Despliegue Railway `21768863-4b42-4b38-8669-2c44072ad1ef` exitoso el 13 de octubre de 2026.
- `GET /api/health` responde `200` con PostgreSQL conectado.
- La ruta de pago exige autenticación (`401` sin sesión), por lo que no expone pedidos ajenos.
- Pendiente: una compra controlada con un producto real habilitado. No se simulan pagos aprobados.

## Dependencias externas pendientes

- Administración: se requiere una cuenta real de empresa identificada para asignar el rol administrativo inicial.
- Reglas comerciales: faltan definiciones aprobadas de pujas, comisiones y ganancias. La configuración está intencionalmente inactiva.
- Dominio propio: se requiere acceso al proveedor DNS para conectar `chatenlugar.cl`; mientras tanto la publicación usa el dominio de Railway.
- Railway mantiene compatibilidad temporal con `railway.json` y avisa su futura deprecación. La aplicación sigue desplegando correctamente; migrar a su formato IaC cuando la CLI de Windows pueda evaluarlo de forma fiable.

## Siguiente acción

Habilitar un producto real y ejecutar una compra controlada de bajo monto para validar el ciclo completo de Flow, retorno y confirmación servidor-a-servidor.

## Actualización visual del espacio de trabajo

- Estado: integrado y desplegado mediante PR #19 (`ee0e03b`).
- Alcance: Campañas, Equipo, Explorar, Tienda y Mi perfil comparten ahora la misma estructura aprobada: lienzo blanco, fondo azul, barra superior, navegación lateral y acciones coral.
- Funciones preservadas: búsqueda contra API, publicaciones y comentarios, pedidos y pago Flow, solicitud de impresión, edición de perfil y cambio de contraseña.
- Validaciones: compilación React, sintaxis de API, revisión de diff y cinco rutas locales correctas. Railway `d67efcf1-f2fa-486e-a920-17c33df6f418` quedó en línea; la URL pública, `/api/health` y los recursos JavaScript/CSS responden `200` con los tipos de contenido correctos.

## Campañas: letras, textos y pujas

- Estado: integrado y verificado en producción mediante PR #22 (`cd048fe`).
- Alcance: textos configurables por letra, una puja por persona y letra, límite predeterminado de cinco pujas, revelación del texto ganador y avance seguro a la siguiente letra.
- Chat: cada texto seleccionado desbloquea un chat personalizado; las pujas y mensajes quedan registrados como interacciones de esquirlas, sin asignar valores monetarios.
- Empates: quedan bloqueados para una resolución administrativa auditada; no se aplica un desempate inventado.
- Reglas: las referencias de 1.000 esquirlas, comisiones de poleras y fardos se guardan como configuración inactiva hasta recibir una fórmula comercial aprobada.
- Producción: `GET /api/campaigns/hola/letter-chat` responde `200` con la letra H, tres opciones de texto y el límite de cinco pujas.
- Cuenta administrativa: `Joseamaro22@gmail.com` aún no existe en PostgreSQL. Debe registrarse antes de asignarle el rol de administración.

## Frontend según el PDF del CEO (2 de noviembre de 2026)

- Alcance: el frontend anterior se retiró y se reemplazó por las tres pantallas del PDF entregado por el CEO: `/`, `/concepto/:termino` y `/crear-usuario`, en `src/lugar/`. El PDF no se versiona porque este repositorio es público.
- Regla de trabajo: el frontend sigue literalmente los PDF, en dibujo y en texto, sin mejoras visuales. Lo que el PDF no define queda pendiente de confirmación.
- Retirado: pantallas de perfil, tienda, pedidos y pago, comunidad, colecciones, notificaciones, administración y espacio de campaña. La API y PostgreSQL siguen activos; esas pantallas vuelven cuando lleguen sus PDF.
- Límite actual: el PDF no dibuja dónde se ingresan correo y contraseña, por lo que no se puede iniciar sesión ni comprar desde la web.
- Datos: las campañas y las opciones de tarjeta vienen de la API. Los nodos y las fichas son el ejemplo del PDF: sus campos van vacíos y el ocultamiento de información no está conectado a las compras.
- Datos iniciales: se agrega la campaña `PIXEL` porque aparece en el PDF.
- Publicación: el servicio se despliega con `railway up`; fusionar en `main` no publica por sí solo.
- Dominio: `chatenlugar.cl` sigue sirviendo el sitio PHP anterior hasta mover el DNS.

## Segundo PDF del CEO (10 de noviembre de 2026)

- Alcance: el PDF trae 14 pantallas. La 12 es igual a `/concepto/:termino` y no cambia. Las demás reemplazan o agregan:
  - `/`: portada del visitante, solo con el buscador y la firma By/AMAROESTUDIO.
  - `/buscar/:termino`: mapamundi con los nodos de lugares y la lista de campañas. Se llega buscando o eligiendo una campaña en el buscador; cada nodo abre `/concepto/:termino`.
  - `/crear-usuario` a `/crear-usuario/9`: los nueve pasos que abre INGRESAR, desde SELECCIONAR LUGAR hasta CREAR HEXÁGONO. Las flechas `<` y `>` del panel avanzan y retroceden, y el último paso lleva a `/by/usuario`.
  - `/by/:usuario`: página del usuario inscrito. Reemplaza el diseño anterior de `/crear-usuario`.
  - `/usuario`: lista MIS CONCEPTOS INSTANTE y demás. El PDF no dice cómo se llega; por ahora solo se abre con la dirección.
- Método: cada pantalla tiene una capa SVG generada desde el PDF, con los dibujos y el texto en fuentes con licencia (Sathu, Myriad Pro). El texto en PT Sans queda como texto real. Comparadas con el PDF en un navegador, las 14 pantallas no tienen desplazamiento; las diferencias restantes, de 0,2 % a 1,2 %, son el suavizado de las letras.
- Notas dentro del dibujo: textos como "ACA PONER TODOS LOS PRODUCTOS...", "DRAG AND DROP" o "SCROLL INFINITO CON CAMPANAS CREADAS" están dentro del marco, así que se muestran tal cual. El scroll infinito de las barras de campañas sí funciona.
- Pendiente de dibujo: escribir un lugar nuevo, elegir la tarjeta en blanco, arrastrar productos a la tienda, editar y guardar el monto de esquirla, los nodos con letra de sugerencia de `/by/usuario`, el menú MIS ..., las flechas de USUARIO y la pantalla para ingresar correo y contraseña. Los campos siguen vacíos y nada se guarda en la base de datos.

## Tercer PDF del CEO (16 de noviembre de 2026)

- Pantalla de acceso nueva en `/ingresar`, conectada a la API real. INGRESAR inicia sesión y lleva al backoffice (`/usuario`); CREAR USUARIO registra a la persona y abre los pasos de creación. Como el diseño solo pide usuario y contraseña, el usuario es el correo y el nombre se toma de la parte antes de la @. Los errores salen en el globo del navegador sobre el campo, porque el PDF no dibuja mensajes. "OLVIDÓ SU CONTRASEÑA" queda como texto: la API no tiene recuperación de contraseña.
- `/crear-usuario` y `/usuario` ahora piden sesión; sin sesión llevan a `/ingresar`.
- Menú de CAMPANAS: se abre y se cierra al apretar CAMPANAS. Muestra PIXEL, SUSHI, PIZZA, HAMBURGUESA y una fila en blanco, como el dibujo; HOLA ya no aparece.
- Mapa: 10 nodos y un desplegable con los ejemplos dibujados ("SIEMPRE MUESTRA EJEMPLOS GUIADOS POR DICCIONARIO"); al escribir se reemplazan por las sugerencias.
- Pasos de creación: son 8, porque el PDF quitó el de chat. Cada uno tiene GUARDAR, que guarda lo elegido y sigue al paso siguiente.
  - Paso 1: el lugar abre LISTADO DE LUGARES e INSCRIBIR LUGAR, hasta 10 lugares.
  - Paso 3 (UNIVERSOS DE INFORMACIÓN): cada columna tiene scroll infinito.
  - Paso 7 (esquirla): la persona escribe el monto.
  - Lo elegido se guarda en la sesión del navegador, porque la API no tiene dónde guardarlo.
- Concepto: se agrega "AGREGAR A HEXAGONO" y la barra del desplegable. Backoffice: el título se movió como en el dibujo. `/by/usuario` no cambió.
- Pendiente de definición: qué muestra "TE POSICIONAS ARRIBA Y MUESTRA TEXTO", el espacio publicitario de VER BURSÁTIL, el arrastre de poleras, qué hacen AGREGAR A HEXAGONO y los cuadrados de cada ficha, y dónde se guardan en la API los lugares y el monto.

## Cuarto PDF del CEO (23 de noviembre de 2026)

- El PDF (`asd.pdf`) trae 18 páginas.
  - 13 iguales al tercero, salvo notas.
  - Un paso nuevo: BILLETE : MERCADO.
  - Textos dentro de las barras de UNIVERSOS DE INFORMACIÓN.
  - Cuatro variantes del backoffice.
- Pasos de creación: ahora son 9. El paso 7 es "CREAR ESQUIRLA – BILLETE : MERCADO", con los billetes de 1, 2, 5, 10 y 20, y el monto pasa al paso 8.
- INGRESAR con éxito ahora lleva a los pasos (`/crear-usuario`), como dice la nota del PDF; antes llevaba al backoffice. CREAR USUARIO sigue igual.
- Menú de CAMPANAS: el deslizador celeste se arrastra de arriba a abajo y, desde donde está dibujado hacia abajo, recorre la lista. Las "campañas afines y sugerencias por diccionario" que debería mostrar todavía no existen como datos.
- Backoffice:
  - Cada opción del menú se marca con la barra negra al seleccionarla o con el puntero encima. Las cuatro primeras siguen la barra dibujada; las demás, la misma posición que la cuarta.
  - Todas muestran "MAYOR INFORMACIÓN EN LA SEGUNDA FASE", como el dibujo.
  - La primera opción ahora dice "CONCEPTOS INSTANTE".
- Pendiente de definición: qué hace elegir un billete, qué muestra cada opción del backoffice en la segunda fase, y de dónde salen las campañas afines del deslizador.

## Ajuste de acceso y tarjetas coleccionables solicitado por el CEO (28 de noviembre de 2026)

- Rama: `feat-ceo-access-and-cards`, commits `f2a653c` y `94066c5`, [PR #28](https://github.com/Rennvvto/chatenlugar/pull/28) fusionado en `main` (`ddd0228`). GitHub no reportó controles automáticos en esa rama.
- Acceso: INGRESAR y CREAR USUARIO continúan en `/crear-usuario` después de autenticar o registrar a la persona. La pantalla informa validación, creación y errores sin cambiar el diseño del PDF.
- Idioma: los textos nuevos usan español con tildes y ñ; no se sustituyen por texto sin acentos.
- Crear usuario: las cinco tarjetas coleccionables en blanco del segundo paso son seleccionables. Solo una tarjeta puede quedar elegida, la selección se conserva durante el flujo y no se puede avanzar sin elegir una.
- Persistencia pendiente: lugar, tarjeta y monto siguen en `sessionStorage` porque la API todavía no tiene un modelo aprobado para guardar los datos del flujo de creación. No se presentan como datos persistidos ni se inventa una entidad de negocio.
- Validaciones: `npm run build`, `node --check server/index.js`, comprobación HTTP local de `/ingresar` y `/crear-usuario/2`, revisión de diff y detector visual de Impeccable superados localmente.
- Despliegue: Railway `ebc58cbb-b6b7-4842-92a2-24378251812d` exitoso. `https://api-production-abc38.up.railway.app/ingresar`, `/crear-usuario/2` y `/api/health` responden `200`; la salud confirma PostgreSQL conectado.
- Dominio: Railway lista `www.chatenlugar.cl` como dominio personalizado, pero el 28 de noviembre respondió `404` desde Internet. Se deja pendiente revisar el DNS o proxy del dominio cuando se autorice esa etapa; no se modificó ninguna configuración externa.

## Tildes, CREAR USUARIO y tarjetas en blanco (14 de diciembre de 2026)

Pedidos del CEO por WhatsApp (27 de noviembre) que el ajuste anterior no cubría:

- Tildes y Ñ: el CEO pidió ponerlas porque su teclado no las tiene. Todos los textos de la página quedan con ortografía correcta: CAMPAÑAS, TEMÁTICAS, INFORMACIÓN, HEXÁGONO, INSCRIPCIÓN, INTERÉS, EXPANSIÓN, ACÁ, TRAVÉS, TAMBIÉN, RECTÁNGULO y "¿OLVIDÓ SU CONTRASEÑA?".
  - En el texto real (PT Sans) se cambió la palabra.
  - En los textos dibujados con fuentes con licencia (Sathu, Myriad Pro) se agregó la tilde o la virgulilla sobre la letra original del PDF, con la forma de PT Sans (fuente libre).
  - El ancho de las palabras no cambia, así que ninguna pantalla se corrió.
- CREAR USUARIO deriva siempre a crear usuario.
  - Con los campos vacíos lleva directo a `/crear-usuario`.
  - Con correo y contraseña, registra a la persona antes de seguir.
  - `/crear-usuario` ya no pide sesión; el backoffice (`/usuario`) sí.
- Tarjetas coleccionables en blanco: las del primer paso (=3, =4, =5) ahora se pueden seleccionar, con el mismo marco que las tarjetas del segundo paso. Solo una queda elegida, se recuerda durante el flujo y hay que elegir una para avanzar. Las del segundo paso siguen como en el ajuste anterior.

## Dominio propio (17 de diciembre de 2026)

- `www.chatenlugar.cl` muestra la plataforma de Railway. Los DNS del dominio pasaron de Benza Hosting a Cloudflare (plan gratuito), y en NIC Chile se cambiaron los servidores de nombres a los de Cloudflare. El hosting de Benza se dio de baja.
- `www` apunta a Railway con un CNAME sin proxy, para que Railway emita su propio certificado. La raíz `chatenlugar.cl` redirige con 301 a `https://www.chatenlugar.cl`, conservando la ruta.
- El dominio no tiene correo: SPF `-all` y DMARC `reject` evitan correos falsos a su nombre.
- Variables en Railway:
  - `PUBLIC_APP_URL=https://www.chatenlugar.cl`, por lo que los retornos de Flow llegan al dominio nuevo.
  - `CLIENT_ORIGIN` incluye `www`, la raíz, el dominio de Railway y los locales.
- La página quedó en blanco al principio porque `CLIENT_ORIGIN` estaba escrita con saltos de línea y el servidor rechazaba con 500 los archivos de la propia página. Desde este cambio:
  - `CLIENT_ORIGIN` acepta comas, espacios o saltos de línea.
  - El dominio propio del servicio siempre está permitido, así que un dominio nuevo ya no deja la página en blanco.
  - Un origen ajeno recibe la respuesta sin permiso CORS, en vez de un error 500.
- Pendientes:
  - Activar la verificación en dos pasos en la cuenta de Cloudflare.
  - Hacer un pago de prueba con Flow en el dominio nuevo.
  - Que la empresa revise con Benza las facturas antiguas que figuran vencidas.

## Pulido visual (17 de diciembre de 2026)

- A pedido del equipo, la plataforma deja de seguir los PDF de forma literal en lo visual. Mantiene la distribución, el azul, el negro y los textos, y agrega un estilo de bloques gráficos:
  - borde negro y sombra negra dura desplazada, más grande al pasar el puntero y más chica al presionar;
  - esquinas redondeadas moderadas;
  - sombra azul tinta sobre los fondos negros y azules.
- Acceso: es una tarjeta con título, campos con ícono, botón para mostrar la contraseña, botones INGRESAR y CREAR USUARIO con forma, y mensajes de error claros en la misma tarjeta.
- Pasos de creación:
  - Los paneles, las flechas y GUARDAR dejaron de ser parte del dibujo: ahora son elementos con sombra y estados.
  - Al avanzar, el paso entra desde la derecha; al volver, desde la izquierda.
  - Las tarjetas elegidas muestran un anillo.
  - Las tarjetas del segundo paso se elevan al pasar el puntero.
- Movimiento:
  - Al buscar, el buscador viaja a su nuevo lugar y los nodos caen sobre el mapa.
  - El menú de CAMPAÑAS entra y sale por la izquierda, y los desplegables se abren con una caída corta.
  - La barra del backoffice se desliza entre opciones.
  - Las fichas del concepto entran en cascada.
- Con "reducir movimiento" activado en el sistema no hay desplazamientos: quedan los fundidos y los cambios de color y estado.
