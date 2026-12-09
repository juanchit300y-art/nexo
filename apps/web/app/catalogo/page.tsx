import Link from "next/link";
import { FiltrosCatalogo } from "../../components/FiltrosCatalogo";
import { cargarCatalogoServidor } from "../../lib/catalogoServidor";
import { API_NEXO } from "../../lib/config";
import type { CatalogoWeb } from "../../lib/tiposWeb";
import styles from "./page.module.css";

type Props = {
  searchParams: Promise<{ nombre?: string; rol?: string }>;
};

// Catálogo completo. Componente de servidor: carga los datos y pasa los héroes y filtros URL
// al componente cliente.
export default async function Catalogo({ searchParams }: Props) {
  const [{ nombre = "", rol = "" }, datosRaw] = await Promise.all([
    searchParams,
    cargarCatalogoServidor(API_NEXO),
  ]);
  const datos = datosRaw as Partial<CatalogoWeb>;
  const heroes = Array.isArray(datos.heroes) ? datos.heroes : [];

  return (
    <main className={styles.pagina}>
      <div className={styles.cabecera}>
        <div>
          <p className="kicker">Arsenal de héroes</p>
          <h1>Catálogo</h1>
        </div>
        <div>
          <p className={styles.descripcion}>
            Explora los {heroes.length} agentes disponibles, consulta sus
            expedientes o recluta tu escuadrón antes de abrir una misión.
          </p>
        </div>
        <Link href="/formacion/1" className="boton-primario">
          Ir a formación →
        </Link>
      </div>

      <FiltrosCatalogo
        heroes={heroes}
        nombreInicial={nombre}
        rolInicial={rol}
      />
    </main>
  );
}
