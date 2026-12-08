import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerHeroe } from "../../../lib/servicios";
import type { Heroe } from "../../../../../packages/dominio/tipos";

type Props = {
  params: Promise<{ id: string }>;
};

// Expediente de un héroe. La ruta debe funcionar al abrirla o recargarla directamente.
export default async function ExpedienteHeroe({ params }: Props) {
  const { id } = await params;
  const numeroId = Number(id);
  if (!Number.isInteger(numeroId) || numeroId <= 0) {
    notFound();
  }

  let heroe: Heroe;
  try {
    heroe = (await obtenerHeroe(numeroId)) as Heroe;
  } catch (e) {
    const err = e as Error & { status?: number };
    if (err.status === 404) {
      notFound();
    }
    throw e;
  }

  const estadisticas = {
    Fuerza: heroe.fuerza,
    Inteligencia: heroe.inteligencia,
    Velocidad: heroe.velocidad,
  };

  return (
    <main className="pagina">
      <Link href="/catalogo">← Volver al catálogo</Link>
      <p className="kicker">{heroe.rol}</p>
      <h1>{heroe.nombre}</h1>
      <p>Coste: {heroe.coste} créditos</p>
      <h2>Estadísticas</h2>
      <ul>
        {Object.entries(estadisticas).map(([nombre, valor]) => (
          <li key={nombre}>
            {nombre}: {valor}
          </li>
        ))}
      </ul>
    </main>
  );
}