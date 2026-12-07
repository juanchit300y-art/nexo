export function probarReducer(
  reducer: (
    estado: number[],
    accion: { tipo: string; id?: number },
  ) => number[],
): boolean {
  const iguales = (a: number[], b: number[]) =>
    Array.isArray(a) &&
    a.length === b.length &&
    a.every((valor, i) => valor === b[i]);

  try {
    // 1. Añadir un ID sin mutar el array original
    const base = [1];
    const agregado = reducer(base, { tipo: "añadir", id: 2 });
    if (
      !iguales(agregado, [1, 2]) ||
      !iguales(base, [1]) ||
      agregado === base
    ) {
      return false;
    }

    // 2. Rechazar duplicados sin mutar
    const conDos = [1, 2];
    const duplicado = reducer(conDos, { tipo: "añadir", id: 2 });
    if (!iguales(duplicado, [1, 2]) || !iguales(conDos, [1, 2])) {
      return false;
    }

    // 3. Rechazar un quinto integrante (máximo 4) sin mutar
    const lleno = [1, 2, 3, 4];
    const quinto = reducer(lleno, { tipo: "añadir", id: 5 });
    if (!iguales(quinto, [1, 2, 3, 4]) || !iguales(lleno, [1, 2, 3, 4])) {
      return false;
    }

    // 4. Retirar un ID existente sin mutar
    const antesRetirar = [1, 2, 3];
    const retirado = reducer(antesRetirar, { tipo: "retirar", id: 2 });
    if (
      !iguales(retirado, [1, 3]) ||
      !iguales(antesRetirar, [1, 2, 3]) ||
      retirado === antesRetirar
    ) {
      return false;
    }

    // 5. Vaciar el equipo sin mutar
    const antesVaciar = [1, 2];
    const vacio = reducer(antesVaciar, { tipo: "vaciar" });
    if (
      !iguales(vacio, []) ||
      !iguales(antesVaciar, [1, 2]) ||
      vacio === antesVaciar
    ) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}
