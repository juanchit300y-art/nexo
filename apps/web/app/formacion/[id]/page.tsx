import Link from "next/link";
import { notFound } from "next/navigation";
import { FiltrosCatalogo } from "../../../components/FiltrosCatalogo";
import { PanelEquipo } from "../../../components/PanelEquipo";
import { Pendiente } from "../../../components/Pendiente";
import { consultarMision } from "../../../lib/consultas";

type Props = {
  params: Promise<{ id: string }>;
};

type MisionGraphQL = {
  nombre: string;
  lugar: { nombre: string };
  heroes: { id: number; nombre: string; rol: string }[];
};

// Formación de un equipo para una misión. La clase tema-formacion cambia el acento a
// dorado en todo lo que está dentro (paso 31), sin estilos nuevos en los componentes.
export default async function Formacion({ params }: Props) {
  const { id } = await params;
  const misionId = Number(id);
  if (!Number.isInteger(misionId) || misionId <= 0) {
    notFound();
  }

  const mision = (await consultarMision(misionId)) as MisionGraphQL | null;
  if (!mision) {
    notFound();
  }

  return (
    <main className="pagina tema-formacion">
      <Link href="/">← Volver a la campaña</Link>
      <p className="kicker">Cuartel de operaciones · {mision.lugar.nombre}</p>
      <h1>{mision.nombre}</h1>
      <section aria-label="Briefing de la misión">
        <p>Lugar: {mision.lugar.nombre}</p>
        <p>
          Héroes sugeridos:{" "}
          {mision.heroes.map((h) => `${h.nombre} (${h.rol})`).join(", ")}
        </p>
      </section>
      <div className="dos-columnas">
        <section aria-label="Héroes disponibles">
          <FiltrosCatalogo />
          <Pendiente pasos={[17, 25]} titulo="Héroes para reclutar">
            Reutiliza la lista del catálogo con TarjetaHeroe. El botón Reclutar despacha
            {" { tipo: \"añadir\", id } "} y marca la tarjeta como seleccionada.
          </Pendiente>
        </section>
        <PanelEquipo misionId={misionId} />
      </div>
    </main>
  );
}