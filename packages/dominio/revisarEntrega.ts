export type Evidencia = {
  paso: number;
  ruta: string;
  simbolo: string;
  prueba: string;
};

export function revisarEntrega(evidencias: Evidencia[]): {
  lista: boolean;
  faltantes: number[];
} {
  const porPaso = new Map<number, Evidencia[]>();

  for (const ev of evidencias) {
    if (!Number.isInteger(ev.paso) || ev.paso < 1 || ev.paso > 29) {
      continue;
    }
    const lista = porPaso.get(ev.paso) ?? [];
    lista.push(ev);
    porPaso.set(ev.paso, lista);
  }

  const faltantes: number[] = [];

  for (let paso = 1; paso <= 29; paso++) {
    const entradas = porPaso.get(paso);
    if (!entradas || entradas.length !== 1) {
      faltantes.push(paso);
      continue;
    }
    const [unica] = entradas;
    const completa =
      unica.ruta.trim().length > 0 &&
      unica.simbolo.trim().length > 0 &&
      unica.prueba.trim().length > 0;

    if (!completa) {
      faltantes.push(paso);
    }
  }

  return {
    lista: faltantes.length === 0,
    faltantes,
  };
}
