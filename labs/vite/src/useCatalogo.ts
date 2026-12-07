import { useEffect, useState } from "react";
import { cargarJSON } from "../../../packages/dominio/cargar";
import { catalogoSchema } from "../../../packages/dominio/esquemas";
import { esObjeto, type EstadoCarga } from "../../../packages/dominio/estado";
import type { Heroe } from "../../../packages/dominio/tipos";

export function useCatalogo(url: string) {
  const [carga, setCarga] = useState<EstadoCarga<Heroe[]>>({
    estado: "cargando",
  });
  const [intento, setIntento] = useState(0);

  // Función que el componente puede llamar para volver a pedir los datos sin recargar la página
  const reintentar = () => {
    setCarga({ estado: "cargando" });
    setIntento((n) => n + 1);
  };

  useEffect(() => {
    const controller = new AbortController();

    cargarJSON<unknown>(url, controller.signal)
      .then((datos) => {
        if (!esObjeto(datos)) throw new Error("Respuesta inválida");
        const validado = catalogoSchema.safeParse(datos);
        if (!validado.success) throw new Error("Catálogo inválido");
        setCarga({ estado: "listo", datos: validado.data.heroes });
      })
      .catch((e) => {
        if (!controller.signal.aborted) {
          setCarga({ estado: "error", mensaje: String(e) });
        }
      });

    // Limpieza: si cambia la url, se reintenta o se desmonta el componente, cancela el fetch anterior
    return () => controller.abort();
  }, [url, intento]);

  return { carga, setCarga, reintentar };
}
