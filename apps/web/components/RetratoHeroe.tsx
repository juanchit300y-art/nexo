import type { CSSProperties } from "react";
import { IMAGEN_AGENTES, IMAGEN_CUERPOS, type HeroeWeb } from "../lib/tiposWeb";
import styles from "./RetratoHeroe.module.css";

type Props = {
  heroe: HeroeWeb;
  variante?: "cuerpo" | "retrato";
  className?: string;
};

export function RetratoHeroe({
  heroe,
  variante = "cuerpo",
  className = "",
}: Props) {
  const arte = heroe.arte;
  if (!arte) {
    return (
      <span className={`${styles.fallback} ${className}`} aria-hidden="true">
        {heroe.nombre.slice(0, 2).toUpperCase()}
      </span>
    );
  }

  const imagen =
    variante === "cuerpo"
      ? arte.cuerpoCompleto || IMAGEN_CUERPOS
      : arte.retrato || IMAGEN_AGENTES;

  const estilo = {
    backgroundImage: `url(${imagen})`,
    "--col": arte.columna,
    "--fila": arte.fila,
  } as CSSProperties;

  const claseBase =
    variante === "cuerpo" ? styles.cuerpoCompleto : styles.retrato;

  return (
    <span
      role="img"
      aria-label={`Ilustración de ${heroe.nombre}`}
      className={`${claseBase} ${className}`}
      style={estilo}
    />
  );
}
