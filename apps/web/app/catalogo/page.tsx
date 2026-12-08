import { FiltrosCatalogo } from "../../components/FiltrosCatalogo";
import { cargarCatalogoServidor } from "../../lib/catalogoServidor";
import { API_NEXO } from "../../lib/config";
import type { Heroe } from "../../../../packages/dominio/tipos";

// Catálogo completo. Componente de servidor: carga los datos y pasa los héroes a un
// componente cliente que filtra.
export default async function Catalogo() {
  const datos = (await cargarCatalogoServidor(API_NEXO)) as { heroes?: Heroe[] };
  const heroes = Array.isArray(datos.heroes) ? datos.heroes : [];

  return (
    <main className="pagina">
      <p className="kicker">Arsenal de héroes</p>
      <h1>Catálogo</h1>
      <FiltrosCatalogo heroes={heroes} />
    </main>
  );
}
