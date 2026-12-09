"use client";

import Image from "next/image";
import { useEquipo } from "../context/equipo";
import { IMAGEN_CIUDAD, type HeroeWeb } from "../lib/tiposWeb";
import { RetratoHeroe } from "./RetratoHeroe";
import styles from "./EscenarioEquipo.module.css";

type Props = {
  heroes: HeroeWeb[];
  lugar: string;
  riesgo?: string;
};

const PLAZAS = [0, 1, 2, 3];

export function EscenarioEquipo({ heroes, lugar, riesgo = "Moderado" }: Props) {
  const { ids, despachar } = useEquipo();

  const heroesSeleccionados = ids
    .map((id) => heroes.find((h) => h.id === id))
    .filter((h): h is HeroeWeb => Boolean(h));

  return (
    <section className={styles.escenario} aria-label="Cuartel de operaciones">
      <Image
        src={IMAGEN_CIUDAD}
        alt={`Cuartel de operaciones en ${lugar}`}
        fill
        sizes="(max-width: 1440px) 100vw, 1440px"
        className={styles.fondo}
      />
      <div className={styles.velo} aria-hidden="true" />

      <div className={styles.leyenda}>
        <span>Cuartel de operaciones · {lugar}</span>
        <span>
          {ids.length}/4 unidades · Riesgo {riesgo.toLowerCase()}
        </span>
      </div>

      <div className={styles.puestos}>
        {PLAZAS.map((indice) => {
          const heroe = heroesSeleccionados[indice];
          if (heroe) {
            return (
              <div key={heroe.id} className={styles.puesto}>
                <RetratoHeroe
                  heroe={heroe}
                  variante="cuerpo"
                  className={styles.figura}
                />
                <div className={styles.pieUnidad}>
                  <span>
                    {heroe.nombre} · {heroe.rol}
                  </span>
                  <button
                    type="button"
                    className={styles.botonQuitar}
                    aria-label={`Retirar a ${heroe.nombre} de la plaza ${indice + 1}`}
                    onClick={() => despachar({ tipo: "retirar", id: heroe.id })}
                  >
                    ×
                  </button>
                </div>
              </div>
            );
          }

          return (
            <div key={`plaza-${indice}`} className={styles.puesto}>
              <a href="#arsenal" className={styles.vacio}>
                <span className={styles.circulo} aria-hidden="true">
                  +
                </span>
                <span>Reclutar unidad</span>
                <span className={styles.etiquetaPlaza}>Plaza {indice + 1}</span>
              </a>
            </div>
          );
        })}
      </div>

      <p className={styles.notaInferior}>
        {ids.length === 0
          ? "Tu escuadrón comienza aquí. Recluta entre 2 y 4 héroes en el arsenal inferior."
          : `Escuadrón activo: ${heroesSeleccionados.map((h) => h.nombre).join(", ")}.`}
      </p>
    </section>
  );
}
