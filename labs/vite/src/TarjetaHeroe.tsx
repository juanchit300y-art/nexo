import type { Heroe } from "../../../packages/dominio/tipos";

export function TarjetaHeroe({
  heroe,
  onReclutar,
}: {
  heroe: Heroe;
  onReclutar: (heroe: Heroe) => void;
}) {
  const estadisticas = {
    Fuerza: heroe.fuerza,
    Inteligencia: heroe.inteligencia,
    Velocidad: heroe.velocidad,
  };

  return (
    <article className="superficie">
      <h2>{heroe.nombre}</h2>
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
      <button className="boton-primario" onClick={() => onReclutar(heroe)}>Reclutar</button>
    </article>
  );
}
