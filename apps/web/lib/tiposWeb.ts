import type { Heroe, Mision } from "../../../packages/dominio/tipos";

export const IMAGEN_PORTADA =
  "https://frontend-ucaldas-yanethm.fly.dev/imagenes/nexo/guardianes.png";
export const IMAGEN_CIUDAD =
  "https://frontend-ucaldas-yanethm.fly.dev/imagenes/nexo/ciudad-misiones.png";
export const IMAGEN_AGENTES =
  "https://frontend-ucaldas-yanethm.fly.dev/imagenes/nexo/agentes.png";
export const IMAGEN_CUERPOS =
  "https://frontend-ucaldas-yanethm.fly.dev/imagenes/nexo/cuerpos-completos.png";

export type ArteHeroe = {
  retrato: string;
  cuerpoCompleto?: string;
  columna: number;
  fila: number;
  columnas: number;
  filas: number;
};

export type HeroeWeb = Heroe & {
  slug?: string;
  faccionId?: number;
  poder?: string;
  descripcion?: string;
  arte?: ArteHeroe;
};

export type MisionWeb = Mision & {
  lugarId?: number;
  riesgo?: string;
  descripcion?: string;
};

export type LugarWeb = {
  id: number;
  nombre: string;
};

export type FaccionWeb = {
  id: number;
  nombre: string;
};

export type CatalogoWeb = {
  heroes: HeroeWeb[];
  misiones: MisionWeb[];
  lugares: LugarWeb[];
  facciones: FaccionWeb[];
};

export type AsignacionWeb = {
  id: number;
  usuarioId: number;
  equipoId: number;
  misionId: number;
};

export function potenciaHeroe(heroe: Heroe): number {
  return Math.round((heroe.fuerza + heroe.inteligencia + heroe.velocidad) / 3);
}
