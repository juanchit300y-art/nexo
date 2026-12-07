import Link from "next/link";

// con next devuelve el enlace de un heroe/{id}
export function rutaHeroe(id: number): string {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("El ID del héroe debe ser un entero positivo");
  }
  return `/heroes/${id}`;
}

export function EnlaceHeroe({ heroe }: { heroe: { id: number; nombre: string } }) {
  return <Link href={rutaHeroe(heroe.id)}>{heroe.nombre}</Link>;
}