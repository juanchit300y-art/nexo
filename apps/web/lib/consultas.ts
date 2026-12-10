import { API_NEXO } from "./config";

const API_BASE = API_NEXO.replace(/\/+$/, "");

async function ejecutarGraphQL<T>(
  query: string,
  variables: Record<string, unknown>,
  token?: string
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}/graphql`, {
    method: "POST",
    headers,
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    let detalle = response.statusText || "Error GraphQL";
    try {
      const cuerpo = await response.json();
      if (cuerpo && typeof cuerpo === "object") {
        detalle =
          cuerpo.errors?.[0]?.message ??
          cuerpo.error?.mensaje ??
          cuerpo.mensaje ??
          detalle;
      }
    } catch {
      // Si el error no trae cuerpo JSON, conservamos statusText
    }
    const error = new Error(`HTTP ${response.status}: ${detalle}`) as Error & { status: number };
    error.status = response.status;
    throw error;
  }

  const json = await response.json();

  if (Array.isArray(json.errors) && json.errors.length > 0) {
    const mensaje = json.errors
      .map((e: { message?: string }) => e.message)
      .filter(Boolean)
      .join("; ");
    throw new Error(mensaje || "Error en la operación GraphQL");
  }

  return json.data as T;
}

const QUERY_MISION = `
  query Mision($id: Int!) {
    mision(id: $id) {
      nombre
      lugar {
        nombre
      }
      heroes {
        id
        nombre
        rol
      }
    }
  }
`;

const MUTATION_ASIGNAR = `
  mutation AsignarEquipo($input: AsignarInput!) {
    asignarEquipo(input: $input) {
      id
      equipoId
      misionId
    }
  }
`;

export async function consultarMision(id: number, token?: string) {
  const data = await ejecutarGraphQL<{ mision: unknown }>(
    QUERY_MISION,
    { id },
    token
  );
  return data.mision;
}

export async function asignarEquipo(
  token: string,
  input: { equipoId: number; misionId: number }
) {
  const data = await ejecutarGraphQL<{ asignarEquipo: unknown }>(
    MUTATION_ASIGNAR,
    { input },
    token
  );
  return data.asignarEquipo;
}