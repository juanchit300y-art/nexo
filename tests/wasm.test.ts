import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { resumirEquipo } from "../packages/dominio/resumir";
import {
  calcularPotenciaConFallback,
  mediaJS,
  type MediaFn,
} from "../labs/vite/src/potenciaWasm";

const equipoPrueba = [
  {
    id: 1,
    nombre: "A",
    rol: "Vanguardia",
    coste: 30,
    fuerza: 60,
    inteligencia: 61,
    velocidad: 61,
  },
  {
    id: 2,
    nombre: "B",
    rol: "Control",
    coste: 30,
    fuerza: 80,
    inteligencia: 70,
    velocidad: 75,
  },
  {
    id: 3,
    nombre: "C",
    rol: "Soporte",
    coste: 30,
    fuerza: 70,
    inteligencia: 85,
    velocidad: 71,
  },
];

describe("WebAssembly potencia.wasm", () => {
  it("calcula la misma potencia que JavaScript (paridad exacta)", async () => {
    const bytes = readFileSync("labs/vite/public/potencia.wasm");
    const { instance } = await WebAssembly.instantiate(bytes);
    const mediaWasm = instance.exports.media as MediaFn;

    expect(mediaWasm(60, 61, 61)).toBeCloseTo(mediaJS(60, 61, 61), 10);
    expect(mediaWasm(0, 0, 0)).toBe(0);

    const resultadoWasm = calcularPotenciaConFallback(equipoPrueba, mediaWasm);
    const resultadoJS = resumirEquipo(equipoPrueba);
    expect(resultadoWasm.origen).toBe("wasm");
    expect(resultadoWasm.potencia).toBe(resultadoJS.potencia);
  });

  it("usa fallback JavaScript cuando WASM no está disponible", () => {
    const resultadoFallback = calcularPotenciaConFallback(equipoPrueba, null);
    const resultadoJS = resumirEquipo(equipoPrueba);
    expect(resultadoFallback.origen).toBe("js");
    expect(resultadoFallback.potencia).toBe(resultadoJS.potencia);
  });
});
