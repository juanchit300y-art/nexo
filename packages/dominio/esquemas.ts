import { z } from "zod";

// zod revisa cada campo en vivo cuando llega la respuesta segun un "molde" (esquema) de como debe venir el JSON
export const heroeSchema = z.object({
  id: z.number(),
  nombre: z.string().min(1),
  rol: z.string().min(1),
  coste: z.number(),
  fuerza: z.number(),
  inteligencia: z.number(),
  velocidad: z.number(),
  arte: z
    .object({
      retrato: z.string(),
      columna: z.number(),
      fila: z.number(),
      columnas: z.number(),
      filas: z.number(),
    })
    .optional(),
});

export const catalogoSchema = z.object({
  heroes: z.array(heroeSchema),
});

// creo un fixture que es un dato de prueba fijo para simular un caso especifico
export const fixtureCatalogoInvalido: unknown = {
  heroes: [
    {
      id: 1,
      nombre: "BRUMA",
      rol: "explorador",
      coste: "50", // alterado a texto a propósito
      fuerza: 70,
      inteligencia: 80,
      velocidad: 90,
    },
  ],
};
