"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { IMAGEN_CIUDAD, type MisionWeb } from "../lib/tiposWeb";
import styles from "./BriefingMision.module.css";

type HeroeSugerido = {
  id: number;
  nombre: string;
  rol: string;
};

type Props = {
  mision: MisionWeb;
  lugar: string;
  heroesSugeridos: HeroeSugerido[];
};

export function BriefingMision({ mision, lugar, heroesSugeridos }: Props) {
  const [abierto, setAbierto] = useState(false);
  const dialogoRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialogo = dialogoRef.current;
    if (!dialogo) return;
    if (abierto && !dialogo.open) {
      dialogo.showModal();
    } else if (!abierto && dialogo.open) {
      dialogo.close();
    }
  }, [abierto]);

  return (
    <>
      <button type="button" className={styles.botonAbrir} onClick={() => setAbierto(true)}>
        Objetivo y condiciones ↗
      </button>

      <dialog
        ref={dialogoRef}
        className={styles.dialogo}
        aria-labelledby="briefing-formacion-titulo"
        onClose={() => setAbierto(false)}
        onClick={(e) => {
          if (e.target === dialogoRef.current) setAbierto(false);
        }}
      >
        <div className={styles.cabecera}>
          <Image
            src={IMAGEN_CIUDAD}
            alt={`Vista de ${lugar}`}
            fill
            sizes="820px"
            className={styles.imagen}
          />
          <div className={styles.velo} aria-hidden="true" />
          <div className={styles.filaCerrar}>
            <button
              type="button"
              className={styles.botonCerrar}
              onClick={() => setAbierto(false)}
            >
              Cerrar ×
            </button>
          </div>
          <div className={styles.tituloBloque}>
            <p className="kicker">Briefing de misión #{mision.id}</p>
            <h2 id="briefing-formacion-titulo">{mision.nombre}</h2>
            <p className={styles.sub}>
              Riesgo {mision.riesgo?.toLowerCase() ?? "moderado"} · {lugar}
            </p>
          </div>
        </div>

        <div className={styles.cuerpo}>
          <div className={styles.bloqueObjetivo}>
            <span className={styles.etiqueta}>Tu objetivo</span>
            <p>{mision.descripcion ?? "Prepara un escuadrón que cumpla las cuatro condiciones."}</p>
          </div>

          <div className={styles.condiciones}>
            <div className={styles.condicion}>
              <span>Integrantes</span>
              <strong>2–4 héroes</strong>
              <span>Sin repetir personajes</span>
            </div>
            <div className={styles.condicion}>
              <span>Presupuesto máximo</span>
              <strong>{mision.presupuesto} cr.</strong>
              <span>Suma del coste del equipo</span>
            </div>
            <div className={styles.condicion}>
              <span>Potencia mínima</span>
              <strong>{mision.objetivo} pts</strong>
              <span>Potencia combinada</span>
            </div>
          </div>

          <div className={styles.caja}>
            <strong>Roles obligatorios</strong>
            <div className={styles.chips}>
              {mision.rolesRequeridos.map((rol) => (
                <span key={rol} className={styles.chip}>
                  {rol}
                </span>
              ))}
            </div>
          </div>

          {heroesSugeridos.length > 0 && (
            <div className={styles.caja}>
              <strong>Agentes sugeridos por GraphQL para {lugar}</strong>
              <div className={styles.chips}>
                {heroesSugeridos.map((h) => (
                  <span key={h.id} className={styles.chipSugerido}>
                    {h.nombre} · {h.rol}
                  </span>
                ))}
              </div>
            </div>
          )}

          <details className={styles.detalles}>
            <summary>¿Cómo se calcula la potencia?</summary>
            <p>
              Cada héroe aporta <code>(Fuerza + Inteligencia + Velocidad) ÷ 3</code>. La potencia
              total del equipo es la suma redondeada de sus integrantes mediante{" "}
              <code>resumirEquipo</code>.
            </p>
          </details>
        </div>
      </dialog>
    </>
  );
}
