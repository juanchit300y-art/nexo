"use client";

import Link from "next/link";
import { useEquipo } from "../context/equipo";
import styles from "./BotonReclutarHeroe.module.css";

type Props = {
  heroeId: number;
};

export function BotonReclutarHeroe({ heroeId }: Props) {
  const { ids, despachar } = useEquipo();
  const enEquipo = ids.includes(heroeId);
  const lleno = !enEquipo && ids.length >= 4;

  function alternar() {
    if (enEquipo) {
      despachar({ tipo: "retirar", id: heroeId });
    } else {
      despachar({ tipo: "añadir", id: heroeId });
    }
  }

  return (
    <div className={styles.acciones}>
      <button
        type="button"
        className={enEquipo ? styles.botonSecundario : "boton-primario"}
        disabled={lleno}
        onClick={alternar}
      >
        {enEquipo
          ? "✓ En tu formación · Retirar"
          : lleno
            ? "Formación llena (4/4)"
            : "+ Reclutar agente"}
      </button>
      <Link href="/formacion/1" className={styles.enlaceFormacion}>
        Ir al cuartel de formación ({ids.length}/4) →
      </Link>
    </div>
  );
}
