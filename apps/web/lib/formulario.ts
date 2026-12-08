import { z } from "zod";

export const equipoSchema = z.object({
  nombre: z
    .string()
    .trim()
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(60, "El nombre no puede superar 60 caracteres"),
  integrantes: z
    .array(z.number().int("Debe ser un entero").positive("Debe ser un ID positivo"))
    .min(2, "El equipo debe tener al menos 2 integrantes")
    .max(4, "El equipo puede tener máximo 4 integrantes")
    .refine(
      (ids) => new Set(ids).size === ids.length,
      "Los integrantes no pueden repetirse"
    ),
});

export function leerFormulario(form: FormData) {
  const nombreCrudo = form.get("nombre");
  const nombre = typeof nombreCrudo === "string" ? nombreCrudo : "";

  const integrantes = form.getAll("integrantes").map((valor) => {
    if (typeof valor !== "string" || valor.trim() === "") return NaN;
    return Number(valor);
  });

  return equipoSchema.safeParse({ nombre, integrantes });
}