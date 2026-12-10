"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { normalizarIds } from "../../../../packages/dominio/normalizarIds";
import { useSesion } from "../../context/sesion";
import { API_NEXO } from "../../lib/config";
import {
  actualizarEquipo,
  crearAsignacion,
  eliminarAsignacion,
  eliminarEquipo,
  listarAsignaciones,
  listarEquipos,
  reemplazarEquipo,
} from "../../lib/operaciones";
import { interpretarEquipo, type Equipo } from "../../lib/respuestaEquipo";
import type {
  AsignacionWeb,
  CatalogoWeb,
  HeroeWeb,
  MisionWeb,
} from "../../lib/tiposWeb";
import styles from "./page.module.css";

function extraerEquiposValidos(equiposRaw: unknown): Equipo[] {
  const lista: Equipo[] = [];
  if (!Array.isArray(equiposRaw)) return lista;
  for (const item of equiposRaw) {
    const resultado = interpretarEquipo(item);
    if (resultado.ok) {
      lista.push(resultado.equipo);
    }
  }
  return lista;
}

// Equipos y asignaciones guardados en la API. Requiere sesión en memoria.
export default function MisEquipos() {
  const { sesion, limpiarSesion } = useSesion();
  const [equipos, setEquipos] = useState<Equipo[]>([]);
  const [asignaciones, setAsignaciones] = useState<AsignacionWeb[]>([]);
  const [heroes, setHeroes] = useState<HeroeWeb[]>([]);
  const [misiones, setMisiones] = useState<MisionWeb[]>([]);
  const [tokenCargado, setTokenCargado] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  // Estado de edición inline
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [nombreEditado, setNombreEditado] = useState("");
  const [integrantesEditados, setIntegrantesEditados] = useState<number[]>([]);
  const [guardandoEdicion, setGuardandoEdicion] = useState(false);

  // Estado para nueva asignación rápida
  const [equipoParaAsignar, setEquipoParaAsignar] = useState("");
  const [misionParaAsignar, setMisionParaAsignar] = useState("1");
  const [creandoAsig, setCreandoAsig] = useState(false);

  async function cargarCatalogoConToken(token: string) {
    const base = API_NEXO.replace(/\/+$/, "");
    const res = await fetch(`${base}/catalogo`, {
      cache: "no-store",
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.ok ? res.json() : {};
  }

  async function cargarDatos(token: string) {
    const [equiposRaw, asignacionesRaw, catalogoRaw] = await Promise.all([
      listarEquipos(token),
      listarAsignaciones(token),
      cargarCatalogoConToken(token),
    ]);

    setEquipos(extraerEquiposValidos(equiposRaw));
    setAsignaciones(
      Array.isArray(asignacionesRaw)
        ? (asignacionesRaw as AsignacionWeb[])
        : [],
    );

    const cat = catalogoRaw as Partial<CatalogoWeb>;
    setHeroes(Array.isArray(cat.heroes) ? cat.heroes : []);
    setMisiones(Array.isArray(cat.misiones) ? cat.misiones : []);
  }

  useEffect(() => {
    if (!sesion) return;
    let cancelado = false;

    Promise.all([
      listarEquipos(sesion.token),
      listarAsignaciones(sesion.token),
      cargarCatalogoConToken(sesion.token),
    ])
      .then(([equiposRaw, asignacionesRaw, catalogoRaw]) => {
        if (cancelado) return;
        setEquipos(extraerEquiposValidos(equiposRaw));
        setAsignaciones(
          Array.isArray(asignacionesRaw)
            ? (asignacionesRaw as AsignacionWeb[])
            : [],
        );
        const cat = catalogoRaw as Partial<CatalogoWeb>;
        setHeroes(Array.isArray(cat.heroes) ? cat.heroes : []);
        setMisiones(Array.isArray(cat.misiones) ? cat.misiones : []);
        setError("");
      })
      .catch((err) => {
        if (cancelado) return;
        const e = err as Error & { status?: number };
        if (e.status === 401) {
          limpiarSesion();
          return;
        }
        setError(
          err instanceof Error
            ? err.message
            : "No se pudieron cargar tus equipos.",
        );
      })
      .finally(() => {
        if (!cancelado) setTokenCargado(sesion.token);
      });

    return () => {
      cancelado = true;
    };
  }, [sesion, limpiarSesion]);

  const cargando = Boolean(sesion) && tokenCargado !== sesion?.token;

  function abrirEdicion(equipo: Equipo) {
    setError("");
    setMensaje("");
    setEditandoId(equipo.id);
    setNombreEditado(equipo.nombre);
    setIntegrantesEditados([...equipo.integrantes]);
  }

  function alternarIntegrante(idHeroe: number) {
    setIntegrantesEditados((actual) => {
      if (actual.includes(idHeroe)) {
        return actual.filter((id) => id !== idHeroe);
      }
      if (actual.length >= 4) return actual;
      return [...actual, idHeroe];
    });
  }

  async function guardarCambios(e: FormEvent, equipoOriginal: Equipo) {
    e.preventDefault();
    if (!sesion) return;
    setError("");
    setMensaje("");

    const nombreLimpio = nombreEditado.trim();
    if (nombreLimpio.length < 3 || nombreLimpio.length > 60) {
      setError("El nombre del equipo debe tener entre 3 y 60 caracteres.");
      return;
    }
    const integrantesLimpios = normalizarIds(integrantesEditados);
    if (integrantesLimpios.length < 2 || integrantesLimpios.length > 4) {
      setError("Un equipo debe tener entre 2 y 4 héroes.");
      return;
    }

    const cambiaronIntegrantes =
      integrantesLimpios.length !== equipoOriginal.integrantes.length ||
      integrantesLimpios.some((id, i) => id !== equipoOriginal.integrantes[i]);

    setGuardandoEdicion(true);
    try {
      const respuesta = cambiaronIntegrantes
        ? await reemplazarEquipo(sesion.token, equipoOriginal.id, {
            nombre: nombreLimpio,
            integrantes: integrantesLimpios,
          })
        : await actualizarEquipo(sesion.token, equipoOriginal.id, {
            nombre: nombreLimpio,
          });

      const validado = interpretarEquipo(respuesta);
      if (!validado.ok) {
        setError(`La API devolvió un formato inesperado: ${validado.error}`);
        return;
      }

      setEditandoId(null);
      setMensaje(`Cambios guardados en «${validado.equipo.nombre}».`);
      await cargarDatos(sesion.token);
    } catch (err) {
      const errObj = err as Error & { status?: number };
      if (errObj.status === 401) {
        limpiarSesion();
        return;
      }
      setError(
        err instanceof Error
          ? err.message
          : "No se pudieron guardar los cambios.",
      );
    } finally {
      setGuardandoEdicion(false);
    }
  }

  async function manejarEliminarEquipo(equipo: Equipo) {
    if (!sesion) return;
    setError("");
    setMensaje("");
    try {
      await eliminarEquipo(sesion.token, equipo.id);
      setMensaje(
        `Equipo «${equipo.nombre}» eliminado correctamente (HTTP 204).`,
      );
      await cargarDatos(sesion.token);
    } catch (err) {
      const e = err as Error & { status?: number };
      if (e.status === 401) {
        limpiarSesion();
      } else if (e.status === 409) {
        setError(
          `No se puede eliminar «${equipo.nombre}» (HTTP 409): tiene asignaciones activas. Elimina primero sus asignaciones más abajo.`,
        );
      } else {
        setError(e.message || "Error al eliminar el equipo.");
      }
    }
  }

  async function manejarCrearAsignacion(e: FormEvent) {
    e.preventDefault();
    if (!sesion || !equipoParaAsignar || !misionParaAsignar) return;
    setError("");
    setMensaje("");
    setCreandoAsig(true);
    try {
      await crearAsignacion(sesion.token, {
        equipoId: Number(equipoParaAsignar),
        misionId: Number(misionParaAsignar),
      });
      setMensaje("Asignación creada correctamente.");
      await cargarDatos(sesion.token);
    } catch (err) {
      const errObj = err as Error & { status?: number };
      if (errObj.status === 401) {
        limpiarSesion();
        return;
      }
      setError(
        err instanceof Error ? err.message : "No se pudo crear la asignación.",
      );
    } finally {
      setCreandoAsig(false);
    }
  }

  async function manejarEliminarAsignacion(id: number) {
    if (!sesion) return;
    setError("");
    setMensaje("");
    try {
      await eliminarAsignacion(sesion.token, id);
      setMensaje(`Asignación #${id} eliminada correctamente (HTTP 204).`);
      await cargarDatos(sesion.token);
    } catch (err) {
      const errObj = err as Error & { status?: number };
      if (errObj.status === 401) {
        limpiarSesion();
        return;
      }
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo eliminar la asignación.",
      );
    }
  }

  const nombreHeroe = (id: number) =>
    heroes.find((h) => h.id === id)?.nombre ?? `Héroe #${id}`;
  const nombreMision = (id: number) =>
    misiones.find((m) => m.id === id)?.nombre ?? `Misión #${id}`;
  const nombreEquipoPorId = (id: number) =>
    equipos.find((eq) => eq.id === id)?.nombre ?? `Equipo #${id}`;

  if (!sesion) {
    return (
      <main className={styles.pagina}>
        <div>
          <p className="kicker">Operaciones guardadas</p>
          <h1>Mis equipos</h1>
        </div>
        <section className={`superficie ${styles.bloqueSesion}`}>
          <p>
            Inicia sesión para consultar, editar o eliminar tus equipos y
            asignaciones guardadas en la API de NEXO.
          </p>
          <Link href="/ingresar" className="boton-primario">
            Ir a iniciar sesión
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className={styles.pagina}>
      <div className={styles.cabecera}>
        <div>
          <p className="kicker">
            Operaciones guardadas · {sesion.usuario.usuario}
          </p>
          <h1>Mis equipos</h1>
        </div>
        <Link href="/formacion/1" className="boton-primario">
          + Formar nuevo equipo
        </Link>
      </div>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
      {mensaje && (
        <p className={styles.estadoOk} role="status">
          {mensaje}
        </p>
      )}

      {cargando ? (
        <p role="status">Consultando equipos y asignaciones…</p>
      ) : (
        <>
          <section
            className={styles.seccion}
            aria-labelledby="titulo-lista-equipos"
          >
            <h2 id="titulo-lista-equipos">
              Escuadrones registrados ({equipos.length})
            </h2>
            {equipos.length === 0 ? (
              <div className={styles.vacio}>
                <p>
                  Todavía no tienes equipos guardados. Forma uno en una misión
                  para empezar.
                </p>
              </div>
            ) : (
              <ul className={styles.listaEquipos}>
                {equipos.map((equipo) => {
                  const estaEditando = editandoId === equipo.id;
                  return (
                    <li key={equipo.id} className={styles.tarjetaEquipo}>
                      <div className={styles.cabeceraEquipo}>
                        <h3>{equipo.nombre}</h3>
                        <span className={styles.idInsignia}>
                          ID #{equipo.id}
                        </span>
                      </div>

                      <div className={styles.metricas}>
                        <span>
                          Coste: <strong>{equipo.coste} cr.</strong>
                        </span>
                        <span>
                          Potencia: <strong>{equipo.potencia} pts</strong>
                        </span>
                        <span>
                          Roles: <strong>{equipo.roles.join(", ")}</strong>
                        </span>
                      </div>

                      <div className={styles.chips}>
                        {equipo.integrantes.map((idHeroe) => (
                          <span key={idHeroe} className={styles.chip}>
                            {nombreHeroe(idHeroe)}
                          </span>
                        ))}
                      </div>

                      {estaEditando ? (
                        <form
                          className={styles.formEditar}
                          onSubmit={(e) => void guardarCambios(e, equipo)}
                        >
                          <div className={styles.campo}>
                            <label htmlFor={`editar-nombre-${equipo.id}`}>
                              Nombre del equipo
                            </label>
                            <input
                              id={`editar-nombre-${equipo.id}`}
                              type="text"
                              value={nombreEditado}
                              onChange={(e) => setNombreEditado(e.target.value)}
                              required
                            />
                          </div>

                          {heroes.length > 0 && (
                            <div className={styles.campo}>
                              <label>
                                Integrantes ({integrantesEditados.length}/4)
                              </label>
                              <div className={styles.selectorHeroes}>
                                {heroes.map((h) => {
                                  const activo = integrantesEditados.includes(
                                    h.id,
                                  );
                                  return (
                                    <button
                                      key={h.id}
                                      type="button"
                                      className={`${styles.chipHeroe} ${
                                        activo ? styles.chipHeroeActivo : ""
                                      }`}
                                      aria-pressed={activo}
                                      onClick={() => alternarIntegrante(h.id)}
                                    >
                                      {h.nombre}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                          <div className={styles.acciones}>
                            <button
                              type="submit"
                              className="boton-primario"
                              disabled={guardandoEdicion}
                            >
                              {guardandoEdicion
                                ? "Guardando…"
                                : "Guardar cambios"}
                            </button>
                            <button
                              type="button"
                              className={styles.botonSecundario}
                              onClick={() => setEditandoId(null)}
                            >
                              Cancelar
                            </button>
                          </div>
                        </form>
                      ) : (
                        <div className={styles.acciones}>
                          <button
                            type="button"
                            className={styles.botonSecundario}
                            onClick={() => abrirEdicion(equipo)}
                          >
                            Editar
                          </button>
                          <button
                            type="button"
                            className={styles.botonPeligro}
                            onClick={() => void manejarEliminarEquipo(equipo)}
                          >
                            Eliminar
                          </button>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <section
            className={styles.seccion}
            aria-labelledby="titulo-asignaciones"
          >
            <h2 id="titulo-asignaciones">
              Asignaciones a misiones ({asignaciones.length})
            </h2>

            {equipos.length > 0 && misiones.length > 0 && (
              <form
                className={styles.barraAsignar}
                onSubmit={manejarCrearAsignacion}
              >
                <div className={styles.campo}>
                  <label htmlFor="select-equipo">Equipo</label>
                  <select
                    id="select-equipo"
                    value={equipoParaAsignar}
                    onChange={(e) => setEquipoParaAsignar(e.target.value)}
                    required
                  >
                    <option value="">Selecciona un equipo…</option>
                    {equipos.map((eq) => (
                      <option key={eq.id} value={eq.id}>
                        {eq.nombre} ({eq.coste} cr. · {eq.potencia} pts)
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.campo}>
                  <label htmlFor="select-mision">Misión</label>
                  <select
                    id="select-mision"
                    value={misionParaAsignar}
                    onChange={(e) => setMisionParaAsignar(e.target.value)}
                    required
                  >
                    {misiones.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.nombre} (máx. {m.presupuesto} cr. · mín. {m.objetivo}{" "}
                        pts)
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="boton-primario"
                  disabled={creandoAsig}
                >
                  {creandoAsig ? "Asignando…" : "Asignar misión"}
                </button>
              </form>
            )}

            {asignaciones.length === 0 ? (
              <div className={styles.vacio}>
                <p>No tienes asignaciones activas en este momento.</p>
              </div>
            ) : (
              <ul className={styles.listaAsignaciones}>
                {asignaciones.map((asig) => (
                  <li key={asig.id} className={styles.filaAsignacion}>
                    <div>
                      <strong>
                        {nombreEquipoPorId(asig.equipoId)} →{" "}
                        {nombreMision(asig.misionId)}
                      </strong>
                      <p>Asignación #{asig.id}</p>
                    </div>
                    <button
                      type="button"
                      className={styles.botonPeligro}
                      onClick={() => void manejarEliminarAsignacion(asig.id)}
                    >
                      Eliminar asignación
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </main>
  );
}
