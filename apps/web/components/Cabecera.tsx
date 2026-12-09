"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEquipo } from "../context/equipo";
import { useSesion } from "../context/sesion";
import { cerrarSesion } from "../lib/autenticacion";
import styles from "./Cabecera.module.css";

export function Cabecera() {
  const ruta = usePathname();
  const { ids } = useEquipo();
  const { sesion, limpiarSesion } = useSesion();
  const [saliendo, setSaliendo] = useState(false);
  const [errorSalir, setErrorSalir] = useState("");

  async function manejarSalir() {
    if (!sesion) return;
    setErrorSalir("");
    setSaliendo(true);
    try {
      await cerrarSesion(sesion.token);
      limpiarSesion();
    } catch (err) {
      const e = err as Error & { status?: number };
      if (e.status === 401) {
        limpiarSesion();
      } else {
        setErrorSalir(e.message || "Error al cerrar sesión. Reintenta.");
      }
    } finally {
      setSaliendo(false);
    }
  }

  const esActual = (href: string) => {
    if (href === "/") return ruta === "/" ? "page" : undefined;
    return ruta.startsWith(href) ? "page" : undefined;
  };

  return (
    <header className={styles.cabecera}>
      <div className={styles.interior}>
        <Link href="/" className={styles.marca}>
          <span className={styles.marcaNombre}>NEXO</span>
          <span className={styles.marcaSub}>Operations Network</span>
        </Link>

        <nav className={styles.navegacion} aria-label="Principal">
          <Link href="/" className={styles.enlace} aria-current={esActual("/")}>
            Campaña
          </Link>
          <Link
            href="/catalogo"
            className={styles.enlace}
            aria-current={esActual("/catalogo")}
          >
            Catálogo
          </Link>
          <Link
            href="/formacion/1"
            className={styles.enlace}
            aria-current={esActual("/formacion")}
          >
            <span>Sala de mando</span>
            <span
              className={styles.contador}
              aria-label={`${ids.length} héroes en formación`}
            >
              {ids.length}
            </span>
          </Link>
          <Link
            href="/equipos"
            className={styles.enlace}
            aria-current={esActual("/equipos")}
          >
            Mis equipos
          </Link>
          {sesion?.usuario.rol === "coordinador" && (
            <Link
              href="/coordinacion"
              className={styles.enlace}
              aria-current={esActual("/coordinacion")}
            >
              Coordinación
            </Link>
          )}
        </nav>

        {sesion ? (
          <div className={styles.sesion}>
            <span className={styles.usuario}>{sesion.usuario.usuario}</span>
            <button
              type="button"
              className="boton-primario"
              onClick={manejarSalir}
              disabled={saliendo}
            >
              {saliendo ? "Saliendo…" : "Salir"}
            </button>
            {errorSalir && (
              <span className={styles.errorSalir} role="alert">
                {errorSalir}
              </span>
            )}
          </div>
        ) : (
          <Link href="/ingresar" className="boton-primario">
            Ingresar
          </Link>
        )}
      </div>
    </header>
  );
}
