"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { iniciarSesion, registrarUsuario } from "../../lib/autenticacion";
import { useSesion, type Sesion } from "../../context/sesion";
import styles from "./page.module.css";

// Registro e inicio de sesión contra la API docente.
export default function Ingresar() {
  const router = useRouter();
  const { guardarSesion } = useSesion();
  const [modo, setModo] = useState<"login" | "registro">("login");
  const [usuario, setUsuario] = useState("");
  const [clave, setClave] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  async function manejarEnvio(e: FormEvent) {
    e.preventDefault();
    setError("");
    setCargando(true);
    try {
      const sesion = (
        modo === "login"
          ? await iniciarSesion({ usuario: usuario.trim(), clave })
          : await registrarUsuario({ usuario: usuario.trim(), clave })
      ) as Sesion;
      guardarSesion(sesion);
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo autenticar");
    } finally {
      setCargando(false);
    }
  }

  return (
    <main className={styles.pagina}>
      <section className={`superficie ${styles.tarjeta}`}>
        <div className={styles.cabecera}>
          <p className="kicker">Acceso a la central</p>
          <h1>{modo === "login" ? "Ingresar" : "Crear cuenta"}</h1>
          <p className={styles.subtitulo}>
            {modo === "login"
              ? "Inicia sesión para guardar equipos y asignarlos a misiones."
              : "Registra un alias nuevo en la API docente de NEXO."}
          </p>
        </div>

        <div
          className={styles.pestanas}
          role="tablist"
          aria-label="Modo de acceso"
        >
          <button
            type="button"
            role="tab"
            aria-selected={modo === "login"}
            className={`${styles.pestana} ${modo === "login" ? styles.pestanaActiva : ""}`}
            onClick={() => {
              setModo("login");
              setError("");
            }}
          >
            Iniciar sesión
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={modo === "registro"}
            className={`${styles.pestana} ${modo === "registro" ? styles.pestanaActiva : ""}`}
            onClick={() => {
              setModo("registro");
              setError("");
            }}
          >
            Registrarse
          </button>
        </div>

        <form className={styles.formulario} onSubmit={manejarEnvio}>
          <div className={styles.campo}>
            <label htmlFor="usuario">Alias (usuario)</label>
            <input
              id="usuario"
              name="usuario"
              type="text"
              autoComplete="username"
              placeholder="tu_alias"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              required
            />
          </div>

          <div className={styles.campo}>
            <label htmlFor="clave">Clave</label>
            <input
              id="clave"
              name="clave"
              type="password"
              autoComplete={
                modo === "login" ? "current-password" : "new-password"
              }
              placeholder="••••••••"
              value={clave}
              onChange={(e) => setClave(e.target.value)}
              required
            />
          </div>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className={`boton-primario ${styles.botonAncho}`}
            disabled={cargando}
          >
            {cargando
              ? "Ingresando…"
              : modo === "login"
                ? "Ingresar"
                : "Crear cuenta"}
          </button>
        </form>

        <p className={styles.notaSeguridad}>
          Por seguridad, el token de sesión se conserva únicamente en memoria
          mientras la pestaña permanece abierta.
        </p>
      </section>
    </main>
  );
}
