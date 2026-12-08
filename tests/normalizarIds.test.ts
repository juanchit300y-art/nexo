import { describe, expect, it } from "vitest";
import { normalizarIds } from "../packages/dominio/normalizarIds";

describe("normalizarIds", () => {
  it("conserva solo enteros positivos únicos en orden sin mutar la entrada", () => {
    const entrada = [2, "2", 0, -3, 1.5, true, 2, 9];
    const copia = [...entrada];
    expect(normalizarIds(entrada)).toEqual([2, 9]);
    expect(entrada).toEqual(copia);
  });

  it("devuelve [] cuando la entrada no es un array o contiene solo valores inválidos", () => {
    expect(normalizarIds(null)).toEqual([]);
    expect(normalizarIds(undefined)).toEqual([]);
    expect(normalizarIds("123")).toEqual([]);
    expect(normalizarIds([0, -1, 2.5, NaN, Infinity, false, "4"])).toEqual([]);
  });
});
