"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSesion } from "../context/sesion";
import { API_NEXO } from "../lib/config";
import {
  IMAGEN_CIUDAD,
  type CatalogoWeb,
  type LugarWeb,
  type MisionWeb,
} from "../lib/tiposWeb";
import styles from "./ListaMisiones.module.css";

type Props = {
  misiones: MisionWeb[];
  lugares: LugarWeb[];
};

const POSICIONES = [styles.pos1, styles.pos2, styles.pos3];

export function ListaMisiones({ misiones: misionesIniciales, lugares }: Props) {
  const { sesion } = useSesion();
  const [misionesPropias, setMisionesPropias] = useState<MisionWeb[] | null>(null);
  const [misionActiva, setMisionActiva] = useState<MisionWeb | null>(null);
  const dialogoRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    if (!sesion?.token) return;
    let cancelado = false;
    const base = API_NEXO.replace(/\/+$/, "");

    fetch(`${base}/catalogo`, {
      cache: "no-store",
      headers: { Authorization: `Bearer ${sesion.token}` },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((datos: Partial<CatalogoWeb> | null) => {
        if (!cancelado && datos && Array.isArray(datos.misiones)) {
          setMisionesPropias(datos.misiones);
        }
      })
      .catch(() => {
        // Si falla la recarga autenticada, conservamos las misiones públicas SSR.
      });

    return () => {
      cancelado = true;
    };
  }, [sesion?.token]);

  const misiones = sesion?.token && misionesPropias ? misionesPropias : misionesIniciales;

  useEffect(() => {
    const dialogo = dialogoRef.current;
    if (!dialogo) return;
    if (misionActiva && !dialogo.open) {
      dialogo.showModal();
    } else if (!misionActiva && dialogo.open) {
      dialogo.close();
    }
  }, [misionActiva]);

  const nombreLugar = (lugarId?: number) =>
    lugares.find((l) => l.id === lugarId)?.nombre ?? "Ciudad Nexo";

  return (
    <>
      <div className={styles.rejilla}>
        {misiones.map((mision, indice) => {
          const numero = String(indice + 1).padStart(2, "0");
          const clasePos = POSICIONES[indice % POSICIONES.length];
          return (
            <article key={mision.id} className={styles.tarjeta}>
              <div className={styles.portadaMision}>
                <Image
                  src={IMAGEN_CIUDAD}
                  alt={`Escenario de ${mision.nombre}`}
                  fill
                  sizes="(max-width: 680px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={`${styles.imagenMision} ${clasePos}`}
                />
                <div className={styles.insignias}>
                  <span className={styles.insignia}>
                    Riesgo {mision.riesgo?.toLowerCase() ?? "moderado"}
                  </span>
                  {indice === 0 && (
                    <span
                      className={`${styles.insignia} ${styles.insigniaDestacada}`}
                    >
                      Prioritaria
                    </span>
                  )}
                </div>
              </div>

              <div className={styles.cuerpo}>
                <p className={styles.codigo}>
                  Operación {numero} · {nombreLugar(mision.lugarId)}
                </p>
                <h3 className={styles.nombre}>{mision.nombre}</h3>
                <p className={styles.descripcion}>
                  {mision.descripcion ?? "Misión publicada por coordinación."}
                </p>

                <dl className={styles.metricas}>
                  <div>
                    <dt>héroes</dt>
                    <dd>2–4</dd>
                  </div>
                  <div>
                    <dt>créditos máx.</dt>
                    <dd>{mision.presupuesto}</dd>
                  </div>
                  <div>
                    <dt>potencia mín.</dt>
                    <dd>{mision.objetivo}</dd>
                  </div>
                </dl>

                <div className={styles.roles}>
                  <span>Necesitas</span>
                  {mision.rolesRequeridos.map((rol) => (
                    <span key={rol} className={styles.chipRol}>
                      {rol}
                    </span>
                  ))}
                </div>

                <div className={styles.pieTarjeta}>
                  <button
                    type="button"
                    className={styles.botonBriefing}
                    onClick={() => setMisionActiva(mision)}
                  >
                    Ver briefing y requisitos ↗
                  </button>
                  <Link
                    href={`/formacion/${mision.id}`}
                    className={styles.enlaceFormacion}
                  >
                    Formar equipo →
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <dialog
        ref={dialogoRef}
        className={styles.dialogo}
        aria-labelledby="titulo-briefing"
        onClose={() => setMisionActiva(null)}
        onClick={(e) => {
          if (e.target === dialogoRef.current) setMisionActiva(null);
        }}
      >
        {misionActiva && (
          <>
            <div className={styles.cabeceraDialogo}>
              <Image
                src={IMAGEN_CIUDAD}
                alt={`Vista panorámica de ${nombreLugar(misionActiva.lugarId)}`}
                fill
                sizes="820px"
                className={styles.imagenMision}
              />
              <div className={styles.veloDialogo} aria-hidden="true" />
              <div className={styles.filaCerrar}>
                <button
                  type="button"
                  className={styles.botonCerrar}
                  onClick={() => setMisionActiva(null)}
                >
                  Cerrar ×
                </button>
              </div>
              <div className={styles.tituloDialogo}>
                <p className="kicker">
                  Expediente de misión #{misionActiva.id}
                </p>
                <h2 id="titulo-briefing">{misionActiva.nombre}</h2>
                <p className={styles.subDialogo}>
                  Riesgo {misionActiva.riesgo?.toLowerCase() ?? "moderado"} ·{" "}
                  {nombreLugar(misionActiva.lugarId)}
                </p>
              </div>
            </div>

            <div className={styles.cuerpoDialogo}>
              <div className={styles.objetivoCaja}>
                <span className={styles.etiquetaObjetivo}>Tu objetivo</span>
                <div>
                  <p>
                    {misionActiva.descripcion ??
                      "Protege el sector y estabiliza la operación."}
                  </p>
                  <p>
                    Prepara un escuadrón que cumpla las cuatro condiciones:
                    plazas, presupuesto, potencia mínima y roles obligatorios.
                  </p>
                </div>
              </div>

              <div>
                <h3>Condiciones para completar la misión</h3>
                <div className={styles.condicionesGrid}>
                  <div className={styles.condicion}>
                    <span>Integrantes</span>
                    <strong>2–4 héroes</strong>
                    <span>Sin repetir personajes</span>
                  </div>
                  <div className={styles.condicion}>
                    <span>Presupuesto máximo</span>
                    <strong>{misionActiva.presupuesto} créditos</strong>
                    <span>Suma del coste del equipo</span>
                  </div>
                  <div className={styles.condicion}>
                    <span>Potencia mínima</span>
                    <strong>{misionActiva.objetivo} puntos</strong>
                    <span>Potencia combinada</span>
                  </div>
                </div>
              </div>

              <div className={styles.rolesCaja}>
                <div>
                  <strong>Roles obligatorios</strong>
                  <p>Incluye al menos un héroe de cada rol requerido.</p>
                </div>
                <div className={styles.roles}>
                  {misionActiva.rolesRequeridos.map((rol) => (
                    <span
                      key={rol}
                      className={`${styles.insignia} ${styles.insigniaDestacada}`}
                    >
                      {rol}
                    </span>
                  ))}
                </div>
              </div>

              <details className={styles.detalles}>
                <summary>¿Cómo se calcula la potencia?</summary>
                <p>
                  Cada héroe aporta el promedio de sus tres atributos (Fuerza +
                  Inteligencia + Velocidad) ÷ 3. La potencia del equipo es la
                  suma redondeada de todos sus integrantes (función{" "}
                  <code>resumirEquipo</code> del dominio compartido).
                </p>
              </details>

              <div className={styles.pieDialogo}>
                <span>
                  Puedes cambiar los integrantes mientras preparas la misión.
                </span>
                <Link
                  href={`/formacion/${misionActiva.id}`}
                  className="boton-primario"
                  onClick={() => setMisionActiva(null)}
                >
                  Formar equipo para esta misión →
                </Link>
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
