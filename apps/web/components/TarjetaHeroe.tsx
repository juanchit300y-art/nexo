import type { Heroe } from "../../../packages/dominio/tipos";
import { EnlaceHeroe } from "./EnlaceHeroe";

type Props = {
  heroe: Heroe;
  seleccionada?: boolean;
};

// Tarjeta de un héroe del catálogo. Recibe los datos por props; no hace peticiones.
export function TarjetaHeroe({ heroe }: Props) {
  const estadisticas = {
    Fuerza: heroe.fuerza,
    Inteligencia: heroe.inteligencia,
    Velocidad: heroe.velocidad,
  };

  return (
    <article className="tarjeta">
      <h2>
        <EnlaceHeroe heroe={heroe} />
      </h2>
      <p>
        {heroe.rol} · {heroe.coste} créditos
      </p>
      <ul>
        {Object.entries(estadisticas).map(([nombre, valor]) => (
          <li key={nombre}>
            {nombre}: {valor}
          </li>
        ))}
      </ul>
    </article>
  );
}
