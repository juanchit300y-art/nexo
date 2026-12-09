Registro de desarrollo asistido por IA - NEXO

## Uso 1 - normalizarIds (sugerencia rechazada y corregida) ---------------------

Prompt: "Escribe una función en TypeScript que limpie una lista de IDs de héroes dejando solo enteros positivos únicos."

Fragmento recibido: valor.map(Number).filter(Boolean)

Revisión (motivo de rechazo):
- Falla con TypeError si valor no es un array (null, undefined, objeto).
- Convierte strings ("2" -> 2) y booleanos (true -> 1) en vez de exigir typeof === "number".
- .filter(Boolean) deja pasar negativos (-3) y decimales (1.5) porque son truthy.
- No elimina duplicados.

Corrección y prueba: Se implementó packages/dominio/normalizarIds.ts con Array.isArray, typeof === "number", Number.isInteger(item) && item > 0 y Set, verificado con tests/normalizarIds.test.ts (npx vitest run).


## Uso 2 - serializarFiltros (packages/dominio/filtros.ts) ----------------------

Prompt: "Implementa serializarFiltros(nombre, rol) usando URLSearchParams para conservar caracteres especiales."

Fragmento recibido: Uso condicional if (nombre) params.set("nombre", nombre) omitiendo claves vacías.

Revisión: Al probar el caso de filtros vacíos ("", ""), params.get("nombre") devolvía null en lugar de "".

Corrección y prueba: Se simplificó a new URLSearchParams({ nombre, rol }).toString() conservando ambas claves y superando los 3 grupos de casos del paso 11.


## Uso 3 - Manejo de errores de la API v2 (apps/web/lib/servicios.ts) -----------

Prompt: "Crea un helper para leer respuestas HTTP de la API v2 y propagar status y mensaje de error."

Fragmento recibido: detalle = cuerpo.detail ?? cuerpo.error ?? cuerpo.mensaje

Revisión: La API docente devuelve { error: { mensaje: "..." } }, por lo que leer cuerpo.error directamente producía [object Object] en vez del texto.

Corrección y prueba: Se ajustó a cuerpo.error?.mensaje ?? cuerpo.mensaje ?? cuerpo.detail y superó los 3 grupos de pruebas de servicios.ts, operaciones.ts y autenticacion.ts.



## Uso 4 - Integración de vistas en apps/web y auditoría de errores --------------

Prompt: "Integra los componentes restantes de apps/web (portada, formación, equipos y coordinación) usando únicamente tokens CSS y respetando el contrato de la API v2 y los selectores de Playwright."

Fragmento recibido: Componentes de TarjetaHeroe, PanelEquipo y la página /equipos con llamadas a la API v2 y estilos en CSS Modules.

Revisión (fallos detectados):
- En apps/web/components/TarjetaHeroe.tsx se generó un bloque <div className={styles.visual}> duplicado, renderizando dos veces la figura de cada héroe dentro de la misma tarjeta.
- En apps/web/app/equipos/page.tsx ESLint marcó react-hooks/set-state-in-effect por invocar setCargando(true) de forma síncrona dentro de useEffect.
- Se verificó el contrato OpenAPI de POST /misiones (additionalProperties: false) para enviar únicamente nombre, lugarId, presupuesto, objetivo y rolesRequeridos sin campos extra.

Corrección y prueba: Se eliminó el bloque duplicado en TarjetaHeroe.tsx, se refactorizó la carga asíncrona en equipos/page.tsx derivando el estado de carga sin setState síncrono en useEffect, y se validó con npx tsc --noEmit, npm run lint, npm run build, Vitest (12/12) y búsqueda de colores hexadecimales (0 coincidencias en *.module.css).