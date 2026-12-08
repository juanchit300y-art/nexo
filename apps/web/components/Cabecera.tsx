"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSesion } from "../context/sesion";
import { useState } from "react";
import { cerrarSesion } from "../lib/autenticacion";

const enlaces = [
  { href: "/", texto: "Campaña" },
  { href: "/catalogo", texto: "Catálogo" },
  { href: "/equipos", texto: "Mis equipos" },
];

export function Cabecera() {
  const ruta = usePathname();

  // parte de cerrar sesion (el boton)
  const { sesion, limpiarSesion } = useSesion();
  const [saliendo, setSaliendo] = useState(false);
  const [errorSalir, setErrorSalir] = useState("");

  // habilita el boton salir para que revoque el token con cerrarSesion(sesion.token) y luego
  // llame a limpiarSesion()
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

  const actual = (href: string) => (ruta === href ? "page" : undefined);

  return (
    <header className="cabecera-app">
      <Link href="/" className="marca">
        NEXO
      </Link>
      <nav aria-label="Principal">
        {enlaces.map((enlace) => (
          <Link key={enlace.href} href={enlace.href} aria-current={actual(enlace.href)}>
            {enlace.texto}
          </Link>
        ))}
        {sesion?.usuario.rol === "coordinador" && (
          <Link href="/coordinacion" aria-current={actual("/coordinacion")}>
            Coordinación
          </Link>
        )}
      </nav>
      {sesion ? (
        <div className="sesion-app">
          <span>{sesion.usuario.usuario}</span>
          {/* Paso 19: llama a cerrarSesion(sesion.token) y después a limpiarSesion().
              Si falla la red, muestra el error y permite reintentar. */}
          <button type="button" className="boton-primario" onClick={manejarSalir} disabled={saliendo}>
            {saliendo ? "Saliendo…" : "Salir"}
          </button>
          {errorSalir && <span role="alert">{errorSalir}</span>}
        </div>
      ) : (
        <Link href="/ingresar" className="boton-primario">
          Ingresar
        </Link>
      )}
    </header>
  );
}
