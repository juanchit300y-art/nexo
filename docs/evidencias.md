# Evidencias de NEXO

Cada tema necesita implementación y prueba. Este archivo no es una calificación.

## Módulo 3 · Gestores de paquetes

Archivo y símbolo: docs/instalacion.md, package.json, package-lock.json

Prueba o captura: Se ejecutó node --version (v24.22.0), npm install (generando un único lockfile package-lock.json) y npm run dev, verificando que el catálogo NEXO carga los 18 héroes en el navegador.

Qué aprendí: A justificar la elección del gestor de paquetes, mantener un solo lockfile para evitar inconsistencias entre máquinas y diferenciar npm install de los comandos de instalación reproducible (npm ci, pnpm install --frozen-lockfile, yarn install --immutable).

Pendiente: Verificar npm ci dentro del pipeline de CI en el módulo 6.

## Módulo 4 · Primer proyecto React y Vite

Archivo y símbolo: labs/vite/src/TarjetaHeroe.tsx (TarjetaHeroe), labs/vite/src/App.tsx (App, estado seleccionado), packages/dominio/tipos.ts (Heroe) 

Prueba o captura: Se ejecutó npm run dev comprobando HMR al editar el título sin recargar la página y la selección del héroe al pulsar Reclutar; luego npm run build (tsc --noEmit + vite build) generó la carpeta dist/ sin errores. 

Qué aprendí: A separar la interfaz en componentes reutilizables pasando datos y callbacks por props, usar useState para reflejar el héroe elegido en pantalla, y diferenciar el servidor de desarrollo de Vite (con HMR instantáneo) del build de producción optimizado en dist/. 

Pendiente: Compartir tipos o componentes con la aplicación Next.js en apps/web cuando se cree en el paso 15 y comparar sus builds.

## Módulo 3 · TypeScript profundizado

Archivo y símbolo: packages/dominio/estado.ts (EstadoCarga, esObjeto), packages/dominio/esquemas.ts (heroeSchema, catalogoSchema, fixtureCatalogoInvalido), labs/vite/src/App.tsx (App, probarFixtureInvalido), tsconfig.json (strict: true)

Prueba o captura: npm run typecheck pasó sin errores con strict activado; en npm run dev el catálogo real valida con catalogoSchema.safeParse y al pulsar "Simular catálogo inválido" (con coste como texto "50") Zod lo rechaza y la UI muestra el estado de error con opción Reintentar.

Qué aprendí: A evitar estados imposibles usando una unión discriminada genérica (EstadoCarga), usar un type guard (esObjeto) para datos unknown, y validar respuestas externas en tiempo de ejecución con Zod porque TypeScript solo verifica tipos en compilación.

Pendiente: Agregar pruebas automatizadas para los esquemas de Zod en el paso de testing frontend.

## Módulo 3 · Funciones flecha y anónimas

Archivo y símbolo: packages/dominio/filtrar.ts (filtrarHeroes), labs/vite/src/App.tsx (App, estado busqueda y callback onChange)

Prueba o captura: Pasaron los 3 casos de prueba de filtrarHeroes (BRUMA encuentra Bruma, búsqueda vacía conserva los 18 héroes, nombre inexistente devuelve []), npm run typecheck pasó con 0 errores y en npm run dev el buscador filtra la lista en vivo.

Qué aprendí: A usar funciones flecha anónimas como callbacks en .filter() y en eventos de React (onChange). En filtrarHeroes aproveché el cierre léxico (closure) calculando termino una sola vez fuera del callback para que la función flecha lo capture sin recalcularlo por cada héroe y sin crear su propio contexto this.

Pendiente: Agregar pruebas unitarias automatizadas para filtrarHeroes en el paso de testing frontend.

## Módulo 3 · Recorrer arrays y objetos

Archivo y símbolo: packages/dominio/resumir.ts (resumirEquipo), labs/vite/src/App.tsx (App, resumen), labs/vite/src/TarjetaHeroe.tsx (TarjetaHeroe, Object.entries)

Prueba o captura: Pasaron los 3 grupos de casos de resumirEquipo en la plataforma (equipo vacío 0/0, tres héroes coste 90 y potencia 211, roles sin duplicados); npm run typecheck pasó con 0 errores; en npm run dev con los 3 primeros héroes reales muestra "74 créditos · 184 de potencia" y cada ficha renderiza Fuerza, Inteligencia y Velocidad con Object.entries sin duplicar marcado.

Qué aprendí: A combinar reduce para acumular coste y potencia (redondeando con Math.round solo al final), map y Set + Array.from para obtener roles sin duplicados, slice para tomar un subconjunto sin mutar el array, y Object.entries + map para recorrer propiedades de un objeto en JSX sin repetir etiquetas.

Pendiente: Completar find y some/every al validar requisitos de misión y evitar duplicados en el equipo.

## Módulo 3 · Spread y rest

Archivo y símbolo: packages/dominio/reclutar.ts (reclutar, sumarCreditos), labs/vite/src/App.tsx (App, estado equipo y onReclutar) 

Prueba o captura: Pasaron los 3 grupos de casos en la plataforma (añadir héroe sin mutar el array original, rechazar duplicados y quinto integrante, sumarCreditos(20, 30, 40) = 90); npm run typecheck pasó con 0 errores; en npm run dev el contador "Equipo: X / 4" sube hasta 4 y no duplica héroes repetidos. 

Qué aprendí: La diferencia entre spread ([...equipo, heroe]) para copiar y actualizar estado de forma inmutable en React sin usar .push(), y rest (...costes: number[]) para agrupar argumentos variables en un array y agregarlos con .reduce(), además de usar la forma funcional setEquipo(actual => ...) para leer siempre el estado más reciente. 

Pendiente: Incluir una prueba unitaria automatizada con Vitest que detecte mutaciones accidentales (por ejemplo con Object.freeze) en el paso de testing frontend.

## Módulo 3 · JavaScript moderno

Archivo y símbolo: packages/dominio/etiqueta.ts (etiquetaMision), labs/vite/src/detalleMision.ts (obtenerDetalleMision), labs/vite/src/App.tsx (App, etiqueta, abrirDetalleMision) 

Prueba o captura: Pasaron los 3 casos de prueba de etiquetaMision en la plataforma (sin misión devuelve "Sin misión" y 100, conserva presupuesto 0 y conserva nombre vacío); npm run typecheck pasó con 0 errores; en npm run dev se muestra "Misión: Apagón en el puerto · Presupuesto: 0 créditos" y en DevTools > Network el módulo detalleMision.ts se descarga bajo demanda solo al pulsar "Ver detalle de misión". 

Qué aprendí: A separar módulos ES, usar destructuring seguro con mision ?? {}, diferenciar nullish coalescing (??) frente a || para no sobreescribir valores válidos como 0 o "", y cargar código bajo demanda mediante import() dinámico para evitar descargar módulos innecesarios al inicio. 

Pendiente: Aplicar optional chaining (?.) sobre datos opcionales de misiones y héroes al integrar la carga real de misiones en el siguiente paso.

## Módulo 3 · Funciones síncronas y asíncronas

Archivo y símbolo: packages/dominio/cargar.ts (cargarJSON), packages/dominio/resumir.ts (resumirEquipo, puntuación síncrona), labs/vite/src/App.tsx (App, useEffect con AbortController y reintento mediante estado intento) 

Prueba o captura: Pasaron los 3 casos de prueba de cargarJSON en la plataforma (devuelve JSON en 200, rechaza 404 y propaga AbortSignal a fetch); npm run typecheck pasó con 0 errores; en npm run dev (DevTools > Network) se comprobó la cancelación (canceled) en el desmontaje de StrictMode, la carga exitosa 200 de los 18 héroes y el manejo de error con botón Reintentar. 

Qué aprendí: A separar la lógica asíncrona de red en un helper genérico con async/await, validar response.ok porque fetch no rechaza códigos 404/500 por sí solo, propagar AbortSignal para cancelar peticiones en curso sin mostrar errores falsos (!controller.signal.aborted), y combinar la carga asíncrona con validación Zod en el .then(). 

Pendiente: Extraer este efecto a un hook propio e incorporar Promise.all para cargar recursos independientes en el paso 9 (Hooks desde cero).

## Módulo 4 · Hooks desde cero

Archivo y símbolo: labs/vite/src/useCatalogo.ts (useCatalogo), labs/vite/src/App.tsx (App, consumo de useCatalogo y reintentar) 

Prueba o captura: npm run typecheck pasó con 0 errores; en npm run dev el hook gestiona carga, validación con Zod y reintento sin recargar la página (probado con "Simular catálogo inválido" + "Reintentar"), y en DevTools > Network se observó la petición (canceled) al desmontarse el efecto mediante controller.abort(). 

Qué aprendí: A encapsular lógica con estado y efectos (useState, useEffect y limpieza con AbortController) en un hook propio (useCatalogo), desacoplando la carga de datos de la interfaz en App.tsx y controlando el reintento con la dependencia [url, intento]. No se agregó memoización prematura (useMemo/useCallback) porque con 18 héroes no hay cuello de botella medido. 

Pendiente: Conectar equipoReducer con useReducer y Context en el paso 10 (Gestión de estado global).

## Módulo 5 · Gestión de estado global

Archivo y símbolo: packages/dominio/equipoReducer.ts (equipoReducer, Accion), labs/vite/src/App.tsx (App, useReducer, ids, integrantes derivados) 

Prueba o captura: Pasaron los 3 grupos de casos de equipoReducer en la plataforma (añade y retira IDs sin mutar, rechaza duplicados y quinto ID, vacía el equipo); npm run typecheck pasó con 0 errores; en npm run dev se comprobó reclutar hasta 4 héroes, retirar individualmente y vaciar el equipo recalculando coste y potencia en vivo. 

Qué aprendí: A centralizar las transiciones de estado en un reducer puro ((estado, accion) => nuevoEstado) conectado con useReducer y dispatch, guardando solo los IDs del equipo en estado local y derivando los objetos integrantes desde el catálogo remoto (carga.datos.filter(...)) para evitar duplicar datos. 

Pendiente: Exponer este mismo reducer mediante Context compartido entre catálogo y formación en la app Next.js (paso 15 en adelante) y mantener consistencia al guardar/recargar desde servidor.

## Módulo 5 · Formatos de intercambio

Archivo y símbolo: packages/dominio/filtros.ts (serializarFiltros), labs/vite/src/App.tsx (App, consulta, enlace, inicialización de busqueda desde window.location.search), packages/dominio/esquemas.ts (catalogoSchema para JSON) 

Prueba o captura: Pasaron los 3 casos de prueba de serializarFiltros en la plataforma (conserva ñ, espacios y & al decodificar; incluye nombre y rol; admite filtros vacíos); npm run typecheck pasó con 0 errores; en npm run dev al abrir el enlace "Compartir filtros" en otra pestaña se conserva la consulta codificada en la URL y se restaura el filtro en el buscador automáticamente. 

Qué aprendí: A usar URLSearchParams para serializar y leer filtros compartibles sin concatenar texto manualmente (evitando que caracteres como &, espacios o ñ rompan la URL), diferenciando el uso de JSON (recursos estructurados validados con Zod) frente a URLSearchParams (estado compartible en la URL, con límite de longitud y solo pares texto) y FormData (formularios y archivos). 

Pendiente: Aplicar FormData y validación en cliente/servidor en el paso de formularios complejos, y filtrar también por rol en la app Next.js.

## Módulo 4 · Componentes UI modernos

Archivo y símbolo: labs/vite/src/EstadoCatalogo.tsx (EstadoCatalogo, Props), labs/vite/src/TarjetaHeroe.tsx (TarjetaHeroe), labs/vite/src/App.tsx (App, integración de EstadoCatalogo con onReintentar y onSeleccionar), packages/estilos/primitivos.css, packages/estilos/semanticos.css (.tema-formacion), packages/estilos/escalas.css, packages/estilos/base.css, packages/estilos/contraste.ts y tests/contraste.test.ts, apps/web/app/globals.css, apps/web/app/layout.tsx, apps/web/components/TarjetaHeroe.module.css y apps/web/components/TarjetaHeroe.tsx a Archivo y símbolo.

Prueba o captura: 

Pasaron los 3 grupos de casos de EstadoCatalogo en la plataforma (carga y error accesibles con role="status" y role="alert", lista vacía "Sin héroes" y nombres recibidos, callbacks Reintentar y seleccionar); npm run typecheck pasó con 0 errores; en npm run dev se comprobaron los 4 estados (cargando, error con Reintentar, vacío al buscar un texto inexistente y selección por ratón y teclado con Tab + Enter). 

las tarjetas del catálogo en http://localhost:3000/catalogo se compararon con la referencia NEXO (mismo fondo #0c181a, tipografía Space Grotesk / DM Sans, elevación en hover y 0 colores hexadecimales en components/*.module.css

Qué aprendí: 

A encapsular los estados visuales y accesibles de un catálogo (carga, error, vacío y lista) en un componente reutilizable con retornos tempranos, usando atributos ARIA (role="status" y role="alert") y botones nativos (<button type="button">) para garantizar navegación por teclado y foco. 

Además, separar tokens primitivos (valores en bruto como --nexo-lima-300 y --nexo-oro-300) de tokens semánticos (uso como --color-acento y --color-foco) permite cambiar toda la vista /formacion/[id] al tema dorado con .tema-formacion sobrescribiendo solo 3 variables sin duplicar estilos en los componentes.

Qué aprendí: Se comprobó el contraste WCAG de la paleta con contraste.ts y tests/contraste.test.ts: --color-borde (#304243 sobre #0c181a) da 1.71, lo cual solo sirve para separadores decorativos, por eso los campos de formulario e inputs interactivos usan --color-borde-fuerte (#6d897a), que supera el mínimo 3:1 exigido por WCAG 1.4.11 para controles de interfaz.


Pendiente: Construir los tokens globales de diseño (pasos 30–36), diálogo y responsive completo a 360, 768 y 1440 px en la aplicación Next.js.

## Módulo 3 · Tooling y flujo de desarrollo

Archivo y símbolo: package.json (scripts dev, build, typecheck, lint, format:check, test), eslint.config.js, .prettierrc, .prettierignore, vitest.config.js, .env.example

Prueba o captura: Pasaron los 3 casos de package.json en la plataforma (JSON válido con seis scripts, tests sin modo watch con vitest run, build encadenado con tsc --noEmit && vite build); en VS Code pasaron en verde npm run lint, npm run format:check, npm run typecheck, npm test y npm run build tras corregir imports sin usar en App.tsx, setState síncrono en useCatalogo.ts y excluir tests/e2e en Vitest.

Qué aprendí: A configurar un flujo de calidad automatizado con ESLint, Prettier, TypeScript y Vitest mediante scripts reproducibles en package.json, evitando que errores de tipos o de lint lleguen al build y separando variables de entorno sin secretos en .env.example.

Pendiente: Documentar la evidencia de revisión de un PR y alias de rutas al avanzar a la aplicación Next.js y CI/CD.

## Módulo 3 · Testing frontend

Archivo y símbolo: tests/equipo.contrato.ts (probarReducer), tests/equipo.test.ts (suite equipoReducer con Vitest), tests/e2e/recorrido.spec.ts (plantilla E2E Playwright) 

Prueba o captura: Pasaron los 3 grupos de casos de probarReducer en la plataforma (acepta un reducer correcto y rechaza implementaciones con duplicados, quinto integrante, mutación, retirada o vaciado defectuosos); en VS Code npm test (vitest run) ejecutó tests/equipo.test.ts con 4/4 pruebas en verde y npm run typecheck pasó con 0 errores. 

Qué aprendí: A escribir pruebas unitarias que validan tanto los casos felices como los casos límite y la inmutabilidad (conservando una copia del estado previo y comprobando que la referencia y su contenido no muten), usando Vitest en modo no-interactivo (vitest run) separado de las pruebas E2E de Playwright. 

Pendiente: Ejecutar las pruebas de componentes con @testing-library/react y el recorrido E2E completo con Playwright (incluyendo el caso negativo de autorización) una vez levantada la app Next.js en apps/web.

## Módulo 4 · Meta-frameworks

Archivo y símbolo: apps/web/components/EnlaceHeroe.tsx (rutaHeroe, EnlaceHeroe), apps/web/app/layout.tsx, apps/web/app/loading.tsx (Cargando), apps/web/app/error.tsx (ErrorPagina), apps/web/app/not-found.tsx (NoEncontrado), apps/web/app/catalogo/page.tsx (Catalogo), apps/web/app/heroes/[id]/page.tsx (ExpedienteHeroe) 

Prueba o captura: Pasaron los 3 grupos de casos de rutaHeroe/EnlaceHeroe en la plataforma (distintos IDs, rechaza cero/negativos/decimales, renderiza enlace con nombre y destino); tsc --noEmit en apps/web pasó con 0 errores; en http://localhost:3000 se verificó la navegación /catalogo → /heroes/1, la recarga directa de /heroes/1 y la pantalla 404 (not-found.tsx) en /heroes/0 y rutas inexistentes. 

Qué aprendí: Cómo funciona el App Router de Next.js con rutas por carpetas, rutas dinámicas ([id]), navegación sin recarga con next/link y archivos especiales (layout.tsx, loading.tsx, error.tsx con "use client" y reset(), y not-found.tsx con notFound()). Decisión de arquitectura: elegimos Next.js frente a Astro o Vite SPA porque NEXO combina catálogo SSR/RSC, rutas dinámicas, sesiones autenticadas, Server Actions y estado interactivo de formación de equipos en un mismo meta-framework React. 

Pendiente: Reemplazar los marcadores <Pendiente> con carga en servidor (paso 16), consumo REST v2 (pasos 17–18), sesiones (paso 19) y tokens globales (pasos 30–36).

## Módulo 4 · Arquitecturas de rendering

Archivo y símbolo: apps/web/lib/catalogoServidor.ts (cargarCatalogoServidor), apps/web/app/catalogo/page.tsx (Catalogo, Server Component SSR/RSC), apps/web/components/FiltrosCatalogo.tsx (FiltrosCatalogo, Client Component con "use client"), apps/web/components/TarjetaHeroe.tsx (TarjetaHeroe), apps/web/app/loading.tsx y apps/web/app/error.tsx 

Prueba o captura: Pasaron los 3 grupos de casos de cargarCatalogoServidor en la plataforma (URL recibida y cache: "no-store", devuelve datos sin fijarlos, propaga errores HTTP con status y errores de red); en apps/web npm run build compiló sin errores marcando /catalogo como ruta dinámica (ƒ SSR) y rutas sin fetch dinámico como estáticas (○ SSG); en npm start (http://localhost:3000/catalogo) el HTML inicial (Ctrl + U) ya contiene los 18 héroes y el filtro por nombre/rol funciona en vivo tras la hidratación. 

Qué aprendí: La diferencia entre SSG (HTML generado en build), SSR con cache: "no-store" (HTML generado en el servidor en cada petición), RSC (componentes de servidor que no envían su JS al navegador) y Client Components ("use client", único JS que se hidrata para useState y eventos interactivos como los filtros). 

Pendiente: Completar la página SSG de información/portada y conectar el planificador interactivo CSR en /formacion/[id] en los siguientes pasos.

## Módulo 5 · Servicios web

Archivo y símbolo: apps/web/lib/servicios.ts (obtenerHeroes, obtenerHeroe, crearEquipo, EntradaEquipo, leerRespuesta), apps/web/lib/config.ts (API_NEXO), apps/web/app/heroes/[id]/page.tsx (ExpedienteHeroe) 

Prueba o captura: Pasaron los 3 grupos de casos de servicios.ts en la plataforma (GET paginado conservando count/next/previous/results, GET detalle con ID recibido, POST /equipos con Content-Type y Authorization Bearer propagando HTTP y red); tsc --noEmit y npm run build en apps/web pasaron sin errores; en http://localhost:3000/heroes/1 se carga el expediente real desde la API v2 y /heroes/999 dispara notFound() al recibir 404. 

Qué aprendí: A centralizar las llamadas HTTP en una capa de servicios diferenciando métodos de lectura públicos (GET /heroes?pagina=... y GET /heroes/{id}) de escrituras autenticadas (POST /equipos con Content-Type: application/json, Authorization: Bearer <token> y JSON.stringify(datos)), y a normalizar el manejo de errores leyendo error.mensaje de la API con su status numérico. 

Pendiente: Completar el resto del CRUD de equipos y asignaciones en el paso 18 (REST API) y conectar crearEquipo al formulario autenticado en los pasos 19–20.

## Módulo 5 · REST API

Archivo y símbolo: apps/web/lib/operaciones.ts (solicitar, listarEquipos, obtenerEquipo, crearEquipo, reemplazarEquipo, actualizarEquipo, eliminarEquipo, listarAsignaciones, obtenerAsignacion, crearAsignacion, reemplazarAsignacion, actualizarAsignacion, eliminarAsignacion), apps/web/lib/servicios.ts (obtenerHeroes, obtenerHeroe) 

Prueba o captura: Pasaron los 3 grupos de casos de operaciones.ts en la plataforma (los 12 métodos con URL, verbo HTTP, token Bearer y cuerpo JSON; datos devueltos sin constantes; manejo de 204 No Content sin leer JSON y propagación de errores 400, 401, 403, 404, 409 y de red); npm run build en apps/web compiló sin errores. 

Qué aprendí: A estructurar un CRUD REST completo sobre una función auxiliar reutilizable (solicitar) que maneja los 5 verbos (GET, POST, PUT para reemplazo total, PATCH para edición parcial y DELETE devolviendo undefined en respuestas 204 No Content sin llamar response.json()), enviando siempre Authorization: Bearer <token> y propagando los códigos HTTP con error.mensaje. 

Pendiente: Conectar estos métodos a las vistas /equipos y /formacion/[id] apenas implementemos la sesión y el token real en el paso 19 (Autenticación y autorización).

## Módulo 5 · Autenticación y autorización

Archivo y símbolo: apps/web/lib/autenticacion.ts (registrarUsuario, iniciarSesion, obtenerUsuarioActual, cerrarSesion, leerRespuestaAuth), apps/web/context/sesion.tsx (SesionProveedor, useSesion), apps/web/app/ingresar/page.tsx (Ingresar), apps/web/components/Cabecera.tsx (Cabecera, manejarSalir) 

Prueba o captura: Pasaron los 3 grupos de casos de autenticacion.ts en la plataforma (registro y login envían credenciales, /auth/me y /auth/logout envían Bearer token, 204 sin leer JSON y rechazo HTTP/red); tsc --noEmit en apps/web pasó con 0 errores; en http://localhost:3000/ingresar se comprobó registro, login con estado "Ingresando…", visualización del usuario en Cabecera, manejo de error 401 y cierre de sesión revocando el token. 

Qué aprendí: A gestionar sesiones verificadas por servidor conservando el token solo en memoria mediante React Context (SesionProveedor), enviando Authorization: Bearer <token> en rutas privadas, revocando el token con POST /auth/logout (204 No Content), limpiando sesión ante un 401 y permitiendo reintentar si falla la red al salir. 

Pendiente: Conectar la vista de /coordinacion para rol coordinador y probar el acceso 403 a un ID ajeno con dos cuentas al conectar /equipos.

## Módulo 5 · Formularios complejos

Archivo y símbolo: apps/web/lib/formulario.ts (equipoSchema, leerFormulario), apps/web/components/FormularioEquipo.tsx (FormularioEquipo con useForm y zodResolver), apps/web/components/PanelEquipo.tsx (PanelEquipo) 

Prueba o captura: Pasaron los 3 grupos de casos de formulario.ts en la plataforma (recorta nombre y convierte IDs de FormData con getAll, rechaza límites e IDs repetidos, entrega resultado discriminado de Zod); tsc --noEmit en apps/web pasó con 0 errores; en http://localhost:3000/formacion/1 se probaron validaciones por campo (nombre corto, IDs repetidos, añadir/quitar integrantes) y el guardado real contra POST /equipos mostrando errores o confirmación del servidor. 

Qué aprendí: A combinar FormData.getAll() con un esquema Zod (trim, min, max, int, positive y .refine con Set para unicidad), y a conectar ese mismo esquema con React Hook Form mediante zodResolver para mostrar errores por campo, manejar puestos dinámicos y evitar enviar payloads inválidos al servidor. 

Pendiente: Integrar los puestos del equipo con EquipoContext y la validación cruzada de presupuesto/roles de la misión al completar /formacion/[id].

## Módulo 5 · APIs type-safe

Archivo y símbolo: apps/web/lib/respuestaEquipo.ts (Equipo, esEquipo, interpretarEquipo), apps/web/components/FormularioEquipo.tsx (FormularioEquipo, validación de respuesta de crearEquipo) 

Prueba o captura: Pasaron los 3 grupos de casos de respuestaEquipo.ts en la plataforma (valida todos los campos y números finitos, rechaza null/campos ausentes/tipos alterados como id string, resultado discriminado conserva el equipo); tsc --noEmit en apps/web pasó con 0 errores; en /formacion/1 la respuesta de crearEquipo se valida con interpretarEquipo antes de renderizar, distinguiendo errores de formato de errores HTTP o de red. 

Qué aprendí: A validar respuestas externas en tiempo de ejecución mediante un type guard (valor is Equipo) con narrowing estricto (Number.isInteger, Number.isFinite) y devolver un resultado discriminado ({ ok: true; equipo } | { ok: false; error }) en lugar de silenciar a TypeScript con casts as. 

Pendiente: Aplicar interpretarEquipo también al listar equipos en /equipos al conectar la vista completa de Mis equipos.

## Módulo 5 · GraphQL

Archivo y símbolo: apps/web/lib/consultas.ts (ejecutarGraphQL, consultarMision, asignarEquipo, QUERY_MISION, MUTATION_ASIGNAR), apps/web/app/formacion/[id]/page.tsx (Formacion) 

Prueba o captura: Pasaron los 3 grupos de casos de consultas.ts en la plataforma (consulta válida contra esquema de prueba, variables y Bearer token en la mutación asignarEquipo, y rechazo de HTTP 200 con arreglo errors además de errores HTTP y de red); tsc --noEmit en apps/web pasó con 0 errores; en http://localhost:3000/formacion/1 y /formacion/2 se renderizan el nombre real de la misión, su lugar y sus héroes desde POST /graphql. 

Qué aprendí: Que GraphQL concentra consultas (query) y escrituras (mutation) en una sola ruta POST /graphql enviando { query, variables }, permite pedir campos anidados (mision → lugar, heroes) en un solo viaje, y exige revisar json.errors incluso cuando la respuesta HTTP es 200 OK. 

Pendiente: Conectar la mutación asignarEquipo al botón "Asignar" en PanelEquipo al completar el flujo de guardado y asignación.

## Módulo 4 · Reactividad y signals

Archivo y símbolo: labs/signals/src/presupuesto.ts (crearPresupuesto, signal costes, computed disponible, añadir, retirar), labs/signals/src/App.tsx (App con useSignals)

Prueba o captura: Pasaron los 3 grupos de casos de presupuesto.ts en la plataforma (saldo derivado tras añadir/retirar, notificación de cambios sin mutar arrays y dos presupuestos independientes); en labs/signals tsc y npm run build pasaron sin errores y en npm run dev al reclutar +25 y +30 el saldo baja a 45 y al retirar el primero sube a 70 sin useState ni useEffect.

Qué aprendí: Cómo funciona la reactividad de grano fino con @preact/signals-core (signal como fuente editable que notifica al reemplazar .value sin mutar, y computed como estado derivado de solo lectura que se recalcula automáticamente). Comparación con React Context: Context re-renderiza todos los consumidores al cambiar el estado y conviene para estado compartido de baja frecuencia (sesión o navegación), mientras que Signals evita re-renders innecesarios y destaca en paneles con cálculos derivados frecuentes (presupuesto, potencia, controles en vivo).

Pendiente: Mantener Context + reducer en apps/web para la sesión y el equipo, y conservar labs/signals como laboratorio comparativo independiente.

## Módulo 6 · WebAssembly

Archivo y símbolo: wasm/potencia.wat (media), labs/vite/public/potencia.wasm (binario compilado), labs/vite/src/potenciaWasm.ts (cargarMediaWasm, calcularPotenciaConFallback, mediaJS), tests/wasm.test.ts (pruebas de paridad y fallback) 

Prueba o captura: Pasaron los 3 grupos de casos de potencia.wat en la plataforma (compila y exporta media, enteros/cero/decimales, sin redondear prematuramente); se compiló labs/vite/public/potencia.wasm con wabt; npm test pasó 6/6 pruebas verificando paridad exacta entre potencia.wasm y resumirEquipo en JS, así como el fallback automático a JS cuando WASM no está disponible; npm run typecheck pasó con 0 errores. 

Qué aprendí: A escribir una función en WAT usando la máquina de pila (local.get, f64.add, f64.const, f64.div), compilarla a .wasm, instanciarla con WebAssembly.instantiateStreaming y diseñar un fallback seguro a JavaScript redondeando solo al final. Conclusión de rendimiento: para 2–4 héroes con aritmética simple, el costo de descargar e instanciar el binario .wasm hace que JavaScript puro sea más rápido; WASM solo compensa en cómputo intensivo sostenido. 

Pendiente: Mantener las pruebas de paridad dentro del pipeline de CI en el paso 27.

## Módulo 6 · Performance web

Archivo y símbolo: apps/web/lib/cacheCatalogo.ts (crearCacheCatalogo, cacheCatalogoPublico, obtener, invalidar) 

Prueba o captura: Pasaron los 3 grupos de casos de cacheCatalogo.ts en la plataforma (dos lecturas simultáneas ejecutan cargar una sola vez, invalidar fuerza recarga, errores permiten reintentar y una promesa pendiente antigua no pisa la caché nueva); npm run build y npm start en apps/web funcionaron sin errores. 

Qué aprendí: A implementar deduplicación de promesas en vuelo y caché en memoria con contador de versión (versionActual === version) para evitar condiciones de carrera al invalidar, aplicándola únicamente a datos públicos (nunca a datos privados por sesión). También a diferenciar métricas de laboratorio (Lighthouse: LCP, CLS, TBT en condiciones simuladas) frente a métricas de campo reales (INP y Core Web Vitals con usuarios reales). 

Pendiente: Registrar las 3 corridas de Lighthouse antes/después con imágenes optimizadas (next/image) y análisis del bundle sobre el sitio desplegado en Vercel.

## Módulo 6 · Desarrollo asistido por IA

Archivo y símbolo: packages/dominio/normalizarIds.ts (normalizarIds), tests/normalizarIds.test.ts, docs/ia.md 

Prueba o captura: Pasaron los 3 grupos de casos de normalizarIds en la plataforma (no convierte strings/booleanos, descarta 0/negativos/decimales/NaN y elimina duplicados sin mutar); npx vitest run pasó 8/8 pruebas y npm run typecheck pasó con 0 errores; los 3 usos de IA y la sugerencia rechazada quedaron documentados en docs/ia.md. 

Qué aprendí: Que el código generado por IA debe auditarse siempre contra el contrato y casos límite reales (por ejemplo Number(true) === 1 y Boolean(-3) === true en valor.map(Number).filter(Boolean)), validando cada corrección con pruebas automatizadas y sin compartir nunca secretos ni credenciales. 

Pendiente: Mantener actualizado docs/ia.md si se incorporan nuevas asistencias durante el cierre del proyecto.

## Módulo 6 · CI/CD y DevOps

Archivo y símbolo: .github/workflows/ci.yml (workflow Calidad, job verificar) 

Prueba o captura: Pasaron los 3 grupos de casos del YAML en la plataforma (eventos push/pull_request y job verificar, checkout@v4 y setup-node@v4 antes de instalar, cinco comandos en orden sin ignorar errores); en GitHub Actions se ejecuta el pipeline completo incluyendo apps/web y labs/signals. 

Qué aprendí: A automatizar la verificación de calidad en cada push y pull request con GitHub Actions usando instalación reproducible (npm ci), lint, typecheck, test -- --run y build en pasos secuenciales que bloquean la integración si cualquiera falla. 

Pendiente: Vincular el despliegue de Vercel al pipeline y conservar el enlace de una ejecución roja y una verde en GitHub Actions.

## Módulo 6 · Despliegue en producción

Archivo y símbolo: scripts/comprobarPublicacion.ts (comprobarPublicacion, consultarStatus), docs/despliegue.md, apps/web/lib/config.ts (API_NEXO) 

Prueba o captura: Pasaron los 3 grupos de casos de comprobarPublicacion en la plataforma (consulta ambas URLs sin duplicar barras, 200/200 produce lista: true, 404 o red produce lista: false conservando la otra respuesta); apps/web se desplegó en Vercel con HTTPS en https://nexo-kohl-nine.vercel.app y variable NEXT_PUBLIC_NEXO_API; la prueba de humo devolvió { lista: true, frontend: 200, api: 200 } y se comprobaron rutas directas (/catalogo, /heroes/1, /formacion/1). 

Qué aprendí: A desplegar un subproyecto Next.js dentro de un monorepo configurando Root Directory (apps/web) y variables de entorno públicas por ambiente, automatizar un smoke test paralelo con Promise.all tolerante a fallos de red individuales, y documentar un procedimiento de Instant Rollback en Vercel. 

Pendiente: Completar la integración visual de los marcadores <Pendiente> restantes y correr la prueba E2E de Playwright contra la URL publicada tras los pasos 29–36.

## Módulo 6 · Profesionalización frontend

Archivo y símbolo: packages/dominio/revisarEntrega.ts (revisarEntrega, Evidencia), docs/evidencias.md, docs/demostracion.md, docs/instalacion.md, docs/despliegue.md, docs/ia.md, README.md 

Prueba o captura: Pasaron los 3 grupos de casos de revisarEntrega en la plataforma (detecta pasos ausentes y campos vacíos, marca duplicados y ordena faltantes, 29 evidencias completas producen lista: true); npm run typecheck, npm test y npm run build pasan sin errores y las 29 secciones de docs/evidencias.md están completas. 

Qué aprendí: A organizar una entrega profesional verificable: historial de commits atómicos, matriz de 29 evidencias trazables a archivos y pruebas reales, guion de sustentación de cinco minutos y documentación ejecutable (instalación, despliegue, IA y rollback). 

Pendiente: Completar los pasos 30–36 de tokens CSS, reemplazar los <Pendiente> restantes en apps/web y actualizar README.md con la URL final de producción.
