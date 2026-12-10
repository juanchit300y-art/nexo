import Link from "next/link";
import { notFound } from "next/navigation";
import { BriefingMision } from "../../../components/BriefingMision";
import { EscenarioEquipo } from "../../../components/EscenarioEquipo";
import { FiltrosCatalogo } from "../../../components/FiltrosCatalogo";
import { FormacionPrivada } from "../../../components/FormacionPrivada";
import { PanelEquipo } from "../../../components/PanelEquipo";
import { cargarCatalogoServidor } from "../../../lib/catalogoServidor";
import { API_NEXO } from "../../../lib/config";
import { consultarMision } from "../../../lib/consultas";
import type { CatalogoWeb, MisionWeb } from "../../../lib/tiposWeb";
import styles from "./page.module.css";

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

  let misionGraphQL: MisionGraphQL | null = null;
  const [misionRes, catalogoRaw] = await Promise.all([
    consultarMision(misionId)
      .then((res) => res as MisionGraphQL | null)
      .catch(() => null),
    cargarCatalogoServidor(API_NEXO),
  ]);
  misionGraphQL = misionRes;

  const catalogo = catalogoRaw as Partial<CatalogoWeb>;
  const heroes = Array.isArray(catalogo.heroes) ? catalogo.heroes : [];
  const misiones = Array.isArray(catalogo.misiones) ? catalogo.misiones : [];

  if (!misionGraphQL) {
    return <FormacionPrivada misionId={misionId} heroesIniciales={heroes} />;
  }

  const misionDetalle: MisionWeb = misiones.find((m) => m.id === misionId) ?? {
    id: misionId,
    nombre: misionGraphQL.nombre,
    presupuesto: 100,
    objetivo: 180,
    rolesRequeridos: ["Vanguardia", "Control"],
    riesgo: "Moderado",
    descripcion:
      "Prepara tu escuadrón y cumple las condiciones de la operación.",
  };

  return (
    <main className={`${styles.pagina} tema-formacion`}>
      <Link href="/" className={styles.volver}>
        ← Volver a la campaña
      </Link>

      <header className={styles.cabecera}>
        <div>
          <p className="kicker">
            Preparación del escuadrón · {misionGraphQL.lugar.nombre}
          </p>
          <h1>{misionDetalle.nombre}</h1>
          <p className={styles.subtitulo}>
            Recluta tus unidades. Equilibra los roles. Prepara y guarda tu
            operación.
          </p>
        </div>

        <BriefingMision
          mision={misionDetalle}
          lugar={misionGraphQL.lugar.nombre}
          heroesSugeridos={misionGraphQL.heroes}
        />
      </header>

      {misionGraphQL.heroes.length > 0 && (
        <p className={styles.sugeridos}>
          <strong>Sugeridos (GraphQL · {misionGraphQL.lugar.nombre}):</strong>{" "}
          {misionGraphQL.heroes
            .map((h) => `${h.nombre} (${h.rol})`)
            .join(" · ")}
        </p>
      )}

      <EscenarioEquipo
        heroes={heroes}
        lugar={misionGraphQL.lugar.nombre}
        riesgo={misionDetalle.riesgo}
      />

      <div id="arsenal" className={styles.dosColumnas}>
        <section className={styles.arsenal} aria-labelledby="titulo-arsenal">
          <div>
            <p className="kicker">02 / El escuadrón</p>
            <h2 id="titulo-arsenal">Arsenal de héroes</h2>
          </div>
          <FiltrosCatalogo
            heroes={heroes}
            compacto
            presupuestoMaximo={misionDetalle.presupuesto}
          />
        </section>

        <PanelEquipo mision={misionDetalle} heroes={heroes} />
      </div>
    </main>
  );
}
