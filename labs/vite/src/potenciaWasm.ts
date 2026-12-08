import type { Heroe } from "../../../packages/dominio/tipos";

export type MediaFn = (
  fuerza: number,
  inteligencia: number,
  velocidad: number,
) => number;

export const mediaJS: MediaFn = (fuerza, inteligencia, velocidad) =>
  (fuerza + inteligencia + velocidad) / 3;

export async function cargarMediaWasm(
  url = "/potencia.wasm",
): Promise<MediaFn | null> {
  try {
    const { instance } = await WebAssembly.instantiateStreaming(fetch(url));
    const media = instance.exports.media;
    if (typeof media !== "function") return null;
    return media as MediaFn;
  } catch {
    return null;
  }
}

export function calcularPotenciaConFallback(
  equipo: Heroe[],
  mediaWasm: MediaFn | null,
): { potencia: number; origen: "wasm" | "js" } {
  const fn = mediaWasm ?? mediaJS;
  const suma = equipo.reduce(
    (acc, h) => acc + fn(h.fuerza, h.inteligencia, h.velocidad),
    0,
  );
  return {
    potencia: Math.round(suma),
    origen: mediaWasm ? "wasm" : "js",
  };
}
