// hacemos dos llamas en una sola peticion
// si sale con exito cuando volvamos a llamar nos va a devolver lo ya calculado
// no guarda errores
// si invalidamos la version se vacia lo que habia, y hay contador para diferenciar las versiones antiguas
export function crearCacheCatalogo<T>(cargar: () => Promise<T>): {
  obtener: () => Promise<T>;
  invalidar: () => void;
} {
  let tieneValor = false;
  let valor: T | undefined;
  let pendiente: Promise<T> | null = null;
  let version = 0;

  function obtener(): Promise<T> {
    if (tieneValor) {
      return Promise.resolve(valor as T);
    }
    if (pendiente) {
      return pendiente;
    }

    const versionActual = version;
    const promesa = cargar().then(
      (resultado) => {
        if (versionActual === version) {
          valor = resultado;
          tieneValor = true;
          pendiente = null;
        }
        return resultado;
      },
      (error) => {
        if (versionActual === version) {
          pendiente = null;
        }
        throw error;
      }
    );

    pendiente = promesa;
    return promesa;
  }

  function invalidar(): void {
    version += 1;
    tieneValor = false;
    valor = undefined;
    pendiente = null;
  }

  return { obtener, invalidar };

  
}

import { cargarCatalogoServidor } from "./catalogoServidor";
import { API_NEXO } from "./config";

export const cacheCatalogoPublico = crearCacheCatalogo(() =>
  cargarCatalogoServidor(API_NEXO)
);