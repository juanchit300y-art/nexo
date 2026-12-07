import type { Heroe } from "./tipos";

// solo recluta el equipo con maximo 3 y no heroes repetidos
export function reclutar(equipo: Heroe[], heroe: Heroe): Heroe[] {
  if (
    equipo.length >= 4 ||
    equipo.some((integrante) => integrante.id === heroe.id)
  ) {
    return equipo;
  }
  return [...equipo, heroe];
}

// cuanto cuesta todo el equipo, cada argumento que entra debe ser un numero
export function sumarCreditos(...costes: number[]): number {
  return costes.reduce((total, coste) => total + coste, 0);
}
