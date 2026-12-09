"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useSesion } from "../../context/sesion";
import { crearMision } from "../../lib/operaciones";
import styles from "./page.module.css";

const ROLES_DISPONIBLES = ["Vanguardia", "Control", "Soporte"] as const;
const LUGARES = [
  { id: 1, nombre: "Puerto Cristal" },
  { id: 2, nombre: "Bosque Vertical" },
  { id: 3, nombre: "Distrito Orbital" },
];

type MisionCreada = {
  id: number;
  nombre: string;
  presupuesto: number;
  objetivo: number;
  rolesRequeridos: string[];
};

// Vista de coordinación. La cabecera solo enlaza aquí si el rol es coordinador, pero
// la API verifica el permiso: un operador que entre por la URL recibe 403.
export default function Coordinacion() {
  const { sesion, limpiarSesion } = useSesion();
  const [nombre, setNombre] = useState("");
  const [lugarId, setLugarId] = useState(1);
  const [presupuesto, setPresupuesto] = useState(110);
  const [objetivo, setObjetivo] = useState(200);
  const [rolesRequeridos, setRolesRequeridos] = useState<string[]>([
    "Vanguardia",
    "Control",
  ]);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");
  const [misionCreada, setMisionCreada] = useState<MisionCreada | null>(null);

  function alternarRol(rol: string) {
    setRolesRequeridos((actual) =>
      actual.includes(rol) ? actual.filter((r) => r !== rol) : [...actual, rol],
    );
  }

  async function manejarEnvio(e: FormEvent) {
    e.preventDefault();
    setError("");
    setMisionCreada(null);

    if (!sesion) {
      setError(
        "Debes iniciar sesión con una cuenta coordinadora para publicar misiones.",
      );
      return;
    }

    const nombreLimpio = nombre.trim();
    if (nombreLimpio.length < 3 || nombreLimpio.length > 60) {
      setError("El nombre de la misión debe tener entre 3 y 60 caracteres.");
      return;
    }
    if (
      !Number.isInteger(presupuesto) ||
      presupuesto < 1 ||
      presupuesto > 1000
    ) {
      setError("El presupuesto debe ser un entero entre 1 y 1000 créditos.");
      return;
    }
    if (!Number.isInteger(objetivo) || objetivo < 1 || objetivo > 400) {
      setError(
        "El objetivo de potencia debe ser un entero entre 1 y 400 puntos.",
      );
      return;
    }
    if (rolesRequeridos.length < 1) {
      setError("Selecciona al menos un rol requerido sin repetir.");
      return;
    }

    setEnviando(true);
    try {
      const creada = (await crearMision(sesion.token, {
        nombre: nombreLimpio,
        lugarId,
        presupuesto,
        objetivo,
        rolesRequeridos: Array.from(new Set(rolesRequeridos)),
      })) as MisionCreada;
      setMisionCreada(creada);
      setNombre("");
    } catch (err) {
      const errObj = err as Error & { status?: number };
      if (errObj.status === 401) {
        limpiarSesion();
      } else if (errObj.status === 403) {
        setError(
          "Acceso denegado (HTTP 403): solo una cuenta con rol coordinador puede publicar nuevas misiones.",
        );
      } else {
        setError(errObj.message || "Error al publicar la misión.");
      }
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className={styles.pagina}>
      <div>
        <p className="kicker">Vista de coordinación</p>
        <h1>Publicar misión</h1>
      </div>

      {!sesion ? (
        <section className={`superficie ${styles.tarjeta}`}>
          <p>
            Necesitas una sesión activa con rol <strong>coordinador</strong>{" "}
            para publicar nuevas misiones en Ciudad Nexo.
          </p>
          <div>
            <Link href="/ingresar" className="boton-primario">
              Ir a iniciar sesión
            </Link>
          </div>
        </section>
      ) : (
        <section className={`superficie ${styles.tarjeta}`}>
          {sesion.usuario.rol !== "coordinador" && (
            <p className={styles.aviso}>
              Sesión activa como <strong>{sesion.usuario.usuario}</strong> (rol{" "}
              <code>{sesion.usuario.rol}</code>). La API validará los permisos
              en el servidor y responderá <code>403</code> si intentas publicar
              sin rol coordinador.
            </p>
          )}

          <form
            className={styles.formulario}
            onSubmit={manejarEnvio}
            noValidate
          >
            <div className={styles.campo}>
              <label htmlFor="mision-nombre">Nombre de la misión</label>
              <input
                id="mision-nombre"
                type="text"
                placeholder="Ej. Defensa del reactor norte"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>

            <div className={styles.campo}>
              <label htmlFor="mision-lugar">Lugar</label>
              <select
                id="mision-lugar"
                value={lugarId}
                onChange={(e) => setLugarId(Number(e.target.value))}
              >
                {LUGARES.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.nombre}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.filaDoble}>
              <div className={styles.campo}>
                <label htmlFor="mision-presupuesto">
                  Presupuesto (1 a 1000)
                </label>
                <input
                  id="mision-presupuesto"
                  type="number"
                  min={1}
                  max={1000}
                  value={presupuesto}
                  onChange={(e) => setPresupuesto(Number(e.target.value))}
                  required
                />
              </div>

              <div className={styles.campo}>
                <label htmlFor="mision-objetivo">
                  Objetivo de potencia (1 a 400)
                </label>
                <input
                  id="mision-objetivo"
                  type="number"
                  min={1}
                  max={400}
                  value={objetivo}
                  onChange={(e) => setObjetivo(Number(e.target.value))}
                  required
                />
              </div>
            </div>

            <fieldset className={styles.grupoRoles}>
              <legend>Roles requeridos (sin repetir)</legend>
              {ROLES_DISPONIBLES.map((rol) => (
                <label key={rol} className={styles.rolOpcion}>
                  <input
                    type="checkbox"
                    checked={rolesRequeridos.includes(rol)}
                    onChange={() => alternarRol(rol)}
                  />
                  <span>{rol}</span>
                </label>
              ))}
            </fieldset>

            {error && (
              <p className={styles.error} role="alert">
                {error}
              </p>
            )}

            {misionCreada && (
              <div className={styles.estadoOk} role="status">
                <strong>
                  Misión publicada (HTTP 201): «{misionCreada.nombre}» (ID #
                  {misionCreada.id})
                </strong>
                <span>
                  Presupuesto: {misionCreada.presupuesto} cr. · Objetivo:{" "}
                  {misionCreada.objetivo} pts · Roles:{" "}
                  {misionCreada.rolesRequeridos.join(", ")}
                </span>
                <Link href={`/formacion/${misionCreada.id}`}>
                  Abrir formación de esta misión →
                </Link>
              </div>
            )}

            <div>
              <button
                type="submit"
                className="boton-primario"
                disabled={enviando}
              >
                {enviando ? "Publicando…" : "Publicar misión"}
              </button>
            </div>
          </form>
        </section>
      )}
    </main>
  );
}
