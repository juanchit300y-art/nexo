import { API_NEXO } from "./config";

const API_BASE = API_NEXO.replace(/\/+$/, "");

  
export type EntradaEquipo = { nombre: string; integrantes: number[] };

async function leerRespuesta(response: Response) {
  if (!response.ok) {
    let detalle = response.statusText || "Error en la solicitud";
    try {
      const cuerpo = await response.json();
      if (cuerpo && typeof cuerpo === "object") {
        detalle = cuerpo.error?.mensaje ?? cuerpo.mensaje ?? cuerpo.detail ?? detalle;
      }
    } catch {
      // Si el cuerpo del error no era JSON, conservamos statusText
    }
    const error = new Error(`HTTP ${response.status}: ${detalle}`) as Error & { status: number };
    error.status = response.status;
    throw error;
  }
  return response.json();
}

export async function obtenerHeroes(pagina: number) {
  const response = await fetch(`${API_BASE}/heroes?pagina=${pagina}`);
  return leerRespuesta(response);
}

export async function obtenerHeroe(id: number) {
  const response = await fetch(`${API_BASE}/heroes/${id}`);
  return leerRespuesta(response);
}

export async function crearEquipo(token: string, datos: EntradaEquipo) {
  const response = await fetch(`${API_BASE}/equipos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(datos),
  });
  return leerRespuesta(response);
}