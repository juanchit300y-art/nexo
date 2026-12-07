import { describe, expect, it } from "vitest";
import { equipoReducer, type Accion } from "../packages/dominio/equipoReducer";
import { probarReducer } from "./equipo.contrato";

describe("equipoReducer", () => {
  it("supera el contrato completo del reducer", () => {
    expect(
      probarReducer((estado, accion) =>
        equipoReducer(estado, accion as Accion),
      ),
    ).toBe(true);
  });

  it("añade un héroe sin mutar el estado original", () => {
    const inicial = [1];
    const resultado = equipoReducer(inicial, { tipo: "añadir", id: 2 });
    expect(resultado).toEqual([1, 2]);
    expect(inicial).toEqual([1]);
  });

  it("rechaza duplicados y un quinto integrante", () => {
    expect(equipoReducer([1, 2], { tipo: "añadir", id: 2 })).toEqual([1, 2]);
    expect(equipoReducer([1, 2, 3, 4], { tipo: "añadir", id: 5 })).toEqual([
      1, 2, 3, 4,
    ]);
  });

  it("retira un ID y vacía el equipo sin mutar", () => {
    const inicial = [1, 2, 3];
    expect(equipoReducer(inicial, { tipo: "retirar", id: 2 })).toEqual([1, 3]);
    expect(equipoReducer(inicial, { tipo: "vaciar" })).toEqual([]);
    expect(inicial).toEqual([1, 2, 3]);
  });
});
