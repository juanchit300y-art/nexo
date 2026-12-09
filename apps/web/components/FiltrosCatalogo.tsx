"use client";

import { useState } from "react";
import Link from "next/link";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";
import { serializarFiltros } from "../../../packages/dominio/filtros";
import { useEquipo } from "../context/equipo";
import { potenciaHeroe, type HeroeWeb } from "../lib/tiposWeb";
import { TarjetaHeroe } from "./TarjetaHeroe";
import styles from "./FiltrosCatalogo.module.css";

type Orden = "nombre" | "coste-asc" | "potencia-desc";

type Props = {
  heroes?: HeroeWeb[];
  nombreInicial?: string;
  rolInicial?: string;
  compacto?: boolean;
  presupuestoMaximo?: number;
};

// Búsqueda por nombre/poder, filtro por rol y ordenamiento.
// Conecta cada TarjetaHeroe con EquipoContext para reclutar o retirar agentes.
export function FiltrosCatalogo({
  heroes = [],
  nombreInicial = "",
  rolInicial = "",
  compacto = false,
  presupuestoMaximo,
}: Props) {
  const { ids, despachar } = useEquipo();
  const [nombre, setNombre] = useState(nombreInicial);
  const [rol, setRol] = useState(rolInicial);
  const [orden, setOrden] = useState<Orden>("nombre");
  const [soloPresupuesto, setSoloPresupuesto] = useState(false);

  const rolesDisponibles = Array.from(new Set(heroes.map((h) => h.rol)));

  const costeActual = heroes
    .filter((h) => ids.includes(h.id))
    .reduce((acc, h) => acc + h.coste, 0);
  const presupuestoRestante =
    presupuestoMaximo !== undefined
      ? presupuestoMaximo - costeActual
      : undefined;

  const porNombre = filtrarHeroes(heroes, nombre);
  const termino = nombre.trim().toLocaleLowerCase();
  const porNombreOPoder = termino
    ? heroes.filter(
        (h) =>
          porNombre.some((p) => p.id === h.id) ||
          (h.poder ?? "").toLocaleLowerCase().includes(termino),
      )
    : heroes;

  const visibles = porNombreOPoder
    .filter((h) => (rol ? h.rol === rol : true))
    .filter((h) => {
      if (!soloPresupuesto || presupuestoRestante === undefined) return true;
      return ids.includes(h.id) || h.coste <= presupuestoRestante;
    })
    .slice()
    .sort((a, b) => {
      if (orden === "coste-asc") return a.coste - b.coste;
      if (orden === "potencia-desc") return potenciaHeroe(b) - potenciaHeroe(a);
      return a.nombre.localeCompare(b.nombre, "es");
    });

  const consulta = serializarFiltros(nombre, rol);
  const equipoLleno = ids.length >= 4;

  function manejarReclutar(heroe: HeroeWeb) {
    if (ids.includes(heroe.id)) {
      despachar({ tipo: "retirar", id: heroe.id });
    } else {
      despachar({ tipo: "añadir", id: heroe.id });
    }
  }

  return (
    <section className={styles.contenedor} aria-label="Arsenal de héroes">
      <div className={styles.controles}>
        <div className={styles.campo}>
          <label htmlFor="buscar-agente">Buscar agente</label>
          <input
            id="buscar-agente"
            type="search"
            placeholder="Buscar por nombre o poder…"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div className={styles.campo}>
          <label htmlFor="ordenar-agentes">Ordenar por</label>
          <select
            id="ordenar-agentes"
            value={orden}
            onChange={(e) => setOrden(e.target.value as Orden)}
          >
            <option value="nombre">Nombre A–Z</option>
            <option value="coste-asc">Menor coste</option>
            <option value="potencia-desc">Mayor potencia</option>
          </select>
        </div>
      </div>

      <div className={styles.filaFiltros}>
        <div className={styles.chips} role="group" aria-label="Filtrar por rol">
          <button
            type="button"
            className={`${styles.chip} ${rol === "" ? styles.chipActivo : ""}`}
            aria-pressed={rol === ""}
            onClick={() => setRol("")}
          >
            Todos
          </button>
          {rolesDisponibles.map((r) => (
            <button
              key={r}
              type="button"
              className={`${styles.chip} ${rol === r ? styles.chipActivo : ""}`}
              aria-pressed={rol === r}
              onClick={() => setRol(r)}
            >
              {r}
            </button>
          ))}
        </div>

        <div className={styles.accionesMeta}>
          {presupuestoMaximo !== undefined && (
            <label className={styles.checkbox}>
              <input
                type="checkbox"
                checked={soloPresupuesto}
                onChange={(e) => setSoloPresupuesto(e.target.checked)}
              />
              <span>Dentro del presupuesto</span>
            </label>
          )}
          <span className={styles.contador}>
            {visibles.length} / {heroes.length} agentes
          </span>
          <Link
            href={`/catalogo?${consulta}`}
            className={styles.enlaceCompartir}
          >
            Compartir filtros
          </Link>
        </div>
      </div>

      {equipoLleno && (
        <p className={styles.avisoLimite} role="status">
          Tu formación ya tiene 4 de 4 héroes. Retira uno para reclutar otro
          agente.
        </p>
      )}

      {visibles.length === 0 ? (
        <div className={styles.vacio}>
          <p>Sin héroes que coincidan con los filtros actuales.</p>
          <button
            type="button"
            className="boton-primario"
            onClick={() => {
              setNombre("");
              setRol("");
              setSoloPresupuesto(false);
            }}
          >
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div
          className={`${styles.rejilla} ${compacto ? styles.rejillaCompacta : ""}`}
        >
          {visibles.map((heroe) => {
            const enEquipo = ids.includes(heroe.id);
            return (
              <TarjetaHeroe
                key={heroe.id}
                heroe={heroe}
                seleccionada={enEquipo}
                deshabilitarReclutar={!enEquipo && equipoLleno}
                onReclutar={manejarReclutar}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
