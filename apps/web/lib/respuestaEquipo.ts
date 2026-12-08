export type Equipo = {
  id: number;
  usuarioId: number;
  nombre: string;
  integrantes: number[];
  coste: number;
  potencia: number;
  roles: string[];
};

function esEnteroPositivo(valor: unknown): valor is number {
  return typeof valor === "number" && Number.isInteger(valor) && valor > 0;
}

function esNumeroFinitoNoNegativo(valor: unknown): valor is number {
  return typeof valor === "number" && Number.isFinite(valor) && valor >= 0;
}

export function esEquipo(valor: unknown): valor is Equipo {
  if (typeof valor !== "object" || valor === null || Array.isArray(valor)) {
    return false;
  }

  const obj = valor as Record<string, unknown>;

  return (
    esEnteroPositivo(obj.id) &&
    esEnteroPositivo(obj.usuarioId) &&
    typeof obj.nombre === "string" &&
    Array.isArray(obj.integrantes) &&
    obj.integrantes.every(esEnteroPositivo) &&
    esNumeroFinitoNoNegativo(obj.coste) &&
    esNumeroFinitoNoNegativo(obj.potencia) &&
    Array.isArray(obj.roles) &&
    obj.roles.every((rol) => typeof rol === "string")
  );
}

export function interpretarEquipo(
  valor: unknown
): { ok: true; equipo: Equipo } | { ok: false; error: string } {
  if (esEquipo(valor)) {
    return { ok: true, equipo: valor };
  }
  return { ok: false, error: "Respuesta inválida" };
}