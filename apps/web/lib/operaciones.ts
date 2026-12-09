import { API_NEXO } from "./config";

const API_BASE = API_NEXO.replace(/\/+$/, "");

async function solicitar(
  ruta: string,
  token: string,
  metodo: "GET" | "POST" | "PUT" | "PATCH" | "DELETE",
  cuerpo?: Record<string, unknown>,
) {
  const headers: Record<string, string> = {
    Authorization: `Bearer ${token}`,
  };

  if (cuerpo !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${API_BASE}${ruta}`, {
    method: metodo,
    headers,
    body: cuerpo !== undefined ? JSON.stringify(cuerpo) : undefined,
  });

  if (!response.ok) {
    let detalle = response.statusText || "Error en la solicitud";
    try {
      const json = await response.json();
      if (json && typeof json === "object") {
        detalle = json.error?.mensaje ?? json.mensaje ?? json.detail ?? detalle;
      }
    } catch {
      // Si el error no trae cuerpo JSON, conservamos statusText
    }
    const error = new Error(`HTTP ${response.status}: ${detalle}`) as Error & {
      status: number;
    };
    error.status = response.status;
    throw error;
  }

  if (response.status === 204) {
    return undefined;
  }

  return response.json();
}

export async function listarEquipos(token: string) {
  return solicitar("/equipos", token, "GET");
}

export async function obtenerEquipo(token: string, id: number) {
  return solicitar(`/equipos/${id}`, token, "GET");
}

export async function crearEquipo(
  token: string,
  datos: Record<string, unknown>,
) {
  return solicitar("/equipos", token, "POST", datos);
}

export async function reemplazarEquipo(
  token: string,
  id: number,
  datos: Record<string, unknown>,
) {
  return solicitar(`/equipos/${id}`, token, "PUT", datos);
}

export async function actualizarEquipo(
  token: string,
  id: number,
  cambios: Record<string, unknown>,
) {
  return solicitar(`/equipos/${id}`, token, "PATCH", cambios);
}

export async function eliminarEquipo(token: string, id: number) {
  return solicitar(`/equipos/${id}`, token, "DELETE");
}

export async function listarAsignaciones(token: string) {
  return solicitar("/asignaciones", token, "GET");
}

export async function obtenerAsignacion(token: string, id: number) {
  return solicitar(`/asignaciones/${id}`, token, "GET");
}

export async function crearAsignacion(
  token: string,
  datos: Record<string, unknown>,
) {
  return solicitar("/asignaciones", token, "POST", datos);
}

export async function reemplazarAsignacion(
  token: string,
  id: number,
  datos: Record<string, unknown>,
) {
  return solicitar(`/asignaciones/${id}`, token, "PUT", datos);
}

export async function actualizarAsignacion(
  token: string,
  id: number,
  cambios: Record<string, unknown>,
) {
  return solicitar(`/asignaciones/${id}`, token, "PATCH", cambios);
}

export async function eliminarAsignacion(token: string, id: number) {
  return solicitar(`/asignaciones/${id}`, token, "DELETE");
}

export async function crearMision(
  token: string,
  datos: Record<string, unknown>,
) {
  return solicitar("/misiones", token, "POST", datos);
}
