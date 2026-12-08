import { API_NEXO } from "./config";

const API_BASE = API_NEXO.replace(/\/+$/, "");

export type Credenciales = { usuario: string; clave: string };

async function leerRespuestaAuth(response: Response) {
  if (!response.ok) {
    let detalle = response.statusText || "Error de autenticación";
    try {
      const json = await response.json();
      if (json && typeof json === "object") {
        detalle = json.error?.mensaje ?? json.mensaje ?? json.detail ?? detalle;
      }
    } catch {
      // Si el error no trae cuerpo JSON, conservamos statusText
    }
    const error = new Error(`HTTP ${response.status}: ${detalle}`) as Error & { status: number };
    error.status = response.status;
    throw error;
  }

  if (response.status === 204) {
    return undefined;
  }

  return response.json();
}

export async function registrarUsuario(datos: Credenciales) {
  const response = await fetch(`${API_BASE}/auth/registro`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos),
  });
  return leerRespuestaAuth(response);
}

export async function iniciarSesion(datos: Credenciales) {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos),
  });
  return leerRespuestaAuth(response);
}

export async function obtenerUsuarioActual(token: string) {
  const response = await fetch(`${API_BASE}/auth/me`, {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
  });
  return leerRespuestaAuth(response);
}

export async function cerrarSesion(token: string): Promise<void> {
  const response = await fetch(`${API_BASE}/auth/logout`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });
  await leerRespuestaAuth(response);
}