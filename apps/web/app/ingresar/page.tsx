"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { iniciarSesion, registrarUsuario } from "../../lib/autenticacion";
import { useSesion, type Sesion } from "../../context/sesion";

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
          ? await iniciarSesion({ usuario, clave })
          : await registrarUsuario({ usuario, clave })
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
    <main className="pagina">
      <h1>{modo === "login" ? "Ingresar" : "Crear cuenta"}</h1>
      <div>
        <button type="button" onClick={() => setModo("login")} disabled={modo === "login"}>
          Iniciar sesión
        </button>
        <button type="button" onClick={() => setModo("registro")} disabled={modo === "registro"}>
          Registrarse
        </button>
      </div>

      <form onSubmit={manejarEnvio}>
        <div>
          <label htmlFor="usuario">Usuario</label>
          <input
            id="usuario"
            name="usuario"
            type="text"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="clave">Clave</label>
          <input
            id="clave"
            name="clave"
            type="password"
            value={clave}
            onChange={(e) => setClave(e.target.value)}
            required
          />
        </div>

        {error && <p role="alert">{error}</p>}

        <button type="submit" className="boton-primario" disabled={cargando}>
          {cargando ? "Ingresando…" : modo === "login" ? "Ingresar" : "Crear cuenta"}
        </button>
      </form>
    </main>
  );
}