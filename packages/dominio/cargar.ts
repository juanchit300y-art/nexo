// es una funcion asincrona porque tarda el servidor en responder y entregar lo qeu buscamos
export async function cargarJSON<T>(
  url: string,
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch(url, { signal }); // signal le pasa la señal de cancelacion a fetch
  if (!response.ok) {
    //solo es ok entre 200 y 299
    throw new Error(`Error HTTP ${response.status} al cargar ${url}`); //para que el error pueda mostrarse
  }

  // devolvemos T generico para usar la misma funcion apra pedir heroes, misiones o cualquier otro JSON
  // convierte el texto JSON en objeto javaScript (tmbn es asincrono) y lo devuelve
  return (await response.json()) as T; //
}
