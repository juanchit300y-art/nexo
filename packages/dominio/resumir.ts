import type { Heroe } from "./tipos";

export function resumirEquipo(equipo: Heroe[]) {
  const coste = equipo.reduce((acc, heroe) => acc + heroe.coste, 0);
  const potencia = equipo.reduce(
    (acc, heroe) =>
      acc + (heroe.fuerza + heroe.velocidad + heroe.inteligencia) / 3,
    0,
  );
  const roles = Array.from(new Set(equipo.map((heroe) => heroe.rol)));

  return { coste: coste, potencia: Math.round(potencia), roles: roles };
}
