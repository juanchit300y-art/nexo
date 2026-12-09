"use client";

import { resumirEquipo } from "../../../packages/dominio/resumir";
import { useEquipo } from "../context/equipo";
import type { HeroeWeb, MisionWeb } from "../lib/tiposWeb";
import { FormularioEquipo } from "./FormularioEquipo";
import { RetratoHeroe } from "./RetratoHeroe";
import styles from "./PanelEquipo.module.css";

type Props = {
  mision: MisionWeb;
  heroes: HeroeWeb[];
};

const PLAZAS = [0, 1, 2, 3];

// Panel lateral de la formación: el equipo actual, sus cifras con resumirEquipo y el formulario.
export function PanelEquipo({ mision, heroes }: Props) {
  const { ids, despachar } = useEquipo();

  const heroesEnEquipo = ids
    .map((id) => heroes.find((h) => h.id === id))
    .filter((h): h is HeroeWeb => Boolean(h));

  const resumen = resumirEquipo(heroesEnEquipo);
  const cumplePlazas = ids.length >= 2 && ids.length <= 4;
  const cumplePresupuesto = resumen.coste <= mision.presupuesto;
  const cumplePotencia = resumen.potencia >= mision.objetivo;
  const rolesFaltantes = mision.rolesRequeridos.filter(
    (rol) => !resumen.roles.includes(rol),
  );
  const escuadronListo =
    cumplePlazas &&
    cumplePresupuesto &&
    cumplePotencia &&
    rolesFaltantes.length === 0;

  const porcentajePresupuesto = Math.min(
    100,
    Math.round((resumen.coste / Math.max(1, mision.presupuesto)) * 100),
  );
  const porcentajePotencia = Math.min(
    100,
    Math.round((resumen.potencia / Math.max(1, mision.objetivo)) * 100),
  );

  return (
    <aside
      className={styles.panel}
      aria-label="Planificador de misión y equipo"
    >
      <div className={styles.encabezado}>
        <p className="kicker">Planificador de misión</p>
        <span
          className={`${styles.estadoInsignia} ${escuadronListo ? styles.estadoListo : ""}`}
        >
          {escuadronListo ? "Escuadrón listo" : "En preparación"}
        </span>
      </div>

      <div>
        <h2 className={styles.tituloMision}>{mision.nombre}</h2>
        {mision.descripcion && (
          <p className={styles.descripcion}>{mision.descripcion}</p>
        )}
      </div>

      <div className={styles.requisitosCaja}>
        <span>
          <strong>2–4 héroes</strong> · Máx. {mision.presupuesto} cr. · Mín.{" "}
          {mision.objetivo} pts
        </span>
        <span>Roles obligatorios: {mision.rolesRequeridos.join(" + ")}</span>
      </div>

      <div>
        <div className={styles.cabeceraPuestos}>
          <h2>Tu formación {ids.length}/4</h2>
          {ids.length > 0 && (
            <button
              type="button"
              className={styles.botonVaciar}
              onClick={() => despachar({ tipo: "vaciar" })}
            >
              Vaciar
            </button>
          )}
        </div>

        <ul className={styles.listaPuestos}>
          {PLAZAS.map((indice) => {
            const heroe = heroesEnEquipo[indice];
            if (heroe) {
              return (
                <li key={heroe.id} className={styles.puestoOcupado}>
                  <RetratoHeroe
                    heroe={heroe}
                    variante="retrato"
                    className={styles.miniRetrato}
                  />
                  <div className={styles.datosPuesto}>
                    <strong>{heroe.nombre}</strong>
                    <span>
                      {heroe.rol} · {heroe.coste} cr.
                    </span>
                  </div>
                  <button
                    type="button"
                    className={styles.botonRetirar}
                    aria-label={`Retirar a ${heroe.nombre}`}
                    onClick={() => despachar({ tipo: "retirar", id: heroe.id })}
                  >
                    ×
                  </button>
                </li>
              );
            }
            return (
              <li key={`vacio-${indice}`} className={styles.puestoVacio}>
                <span aria-hidden="true">+</span>
                <span>Recluta un agente (plaza {indice + 1})</span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className={styles.metricas}>
        <div className={styles.metrica}>
          <div className={styles.metricaTexto}>
            <span>Presupuesto</span>
            <strong
              className={!cumplePresupuesto ? styles.metricaExcedida : ""}
            >
              {resumen.coste} / {mision.presupuesto} cr.
            </strong>
          </div>
          <div className={styles.pista} aria-hidden="true">
            <span
              className={`${styles.relleno} ${!cumplePresupuesto ? styles.rellenoPeligro : ""}`}
              style={{ width: `${porcentajePresupuesto}%` }}
            />
          </div>
        </div>

        <div className={styles.metrica}>
          <div className={styles.metricaTexto}>
            <span>Potencia del equipo</span>
            <strong>
              {resumen.potencia} / {mision.objetivo}
            </strong>
          </div>
          <div className={styles.pista} aria-hidden="true">
            <span
              className={styles.relleno}
              style={{ width: `${porcentajePotencia}%` }}
            />
          </div>
        </div>
      </div>

      <ul className={styles.checklist} aria-label="Requisitos de la misión">
        <li className={cumplePlazas ? styles.cumple : styles.falta}>
          {cumplePlazas ? "✓" : "○"} {ids.length} de 4 plazas (mínimo 2)
        </li>
        <li className={cumplePresupuesto ? styles.cumple : styles.falta}>
          {cumplePresupuesto ? "✓" : "✕"}{" "}
          {cumplePresupuesto
            ? `${mision.presupuesto - resumen.coste} créditos disponibles`
            : `Excedido por ${resumen.coste - mision.presupuesto} créditos`}
        </li>
        <li className={cumplePotencia ? styles.cumple : styles.falta}>
          {cumplePotencia ? "✓" : "○"}{" "}
          {cumplePotencia
            ? `Potencia objetivo alcanzada (${resumen.potencia} pts)`
            : `Faltan ${mision.objetivo - resumen.potencia} puntos de potencia`}
        </li>
        {mision.rolesRequeridos.map((rol) => {
          const cubierto = resumen.roles.includes(rol);
          return (
            <li key={rol} className={cubierto ? styles.cumple : styles.falta}>
              {cubierto ? "✓" : "○"} Rol requerido: {rol}
            </li>
          );
        })}
      </ul>

      <FormularioEquipo misionId={mision.id} />
    </aside>
  );
}
