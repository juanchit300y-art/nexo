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


## Uso 2 - serializarFiltros (packages/dominio/filtros.ts) ------------------------

Prompt: "Implementa serializarFiltros(nombre, rol) usando URLSearchParams para conservar caracteres especiales."

Fragmento recibido: Uso condicional if (nombre) params.set("nombre", nombre) omitiendo claves vacías.

Revisión: Al probar el caso de filtros vacíos ("", ""), params.get("nombre") devolvía null en lugar de "".

Corrección y prueba: Se simplificó a new URLSearchParams({ nombre, rol }).toString() conservando ambas claves y superando los 3 grupos de casos del paso 11.


## Uso 3 - Manejo de errores de la API v2 (apps/web/lib/servicios.ts) -----------------

Prompt: "Crea un helper para leer respuestas HTTP de la API v2 y propagar status y mensaje de error."

Fragmento recibido: detalle = cuerpo.detail ?? cuerpo.error ?? cuerpo.mensaje

Revisión: La API docente devuelve { error: { mensaje: "..." } }, por lo que leer cuerpo.error directamente producía [object Object] en vez del texto.

Corrección y prueba: Se ajustó a cuerpo.error?.mensaje ?? cuerpo.mensaje ?? cuerpo.detail y superó los 3 grupos de pruebas de servicios.ts, operaciones.ts y autenticacion.ts.