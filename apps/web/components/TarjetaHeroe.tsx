import type { Heroe } from "../../../packages/dominio/tipos";
import { EnlaceHeroe } from "./EnlaceHeroe";
import styles from "./TarjetaHeroe.module.css";

type Props = {
  heroe: Heroe;
  seleccionada?: boolean;
  onReclutar?: (heroe: Heroe) => void;
};

// Tarjeta de un héroe del catálogo. Recibe los datos por props; no hace peticiones.
export function TarjetaHeroe({ heroe, seleccionada = false, onReclutar }: Props) {
  const estadisticas = {
    Fuerza: heroe.fuerza,
    Inteligencia: heroe.inteligencia,
    Velocidad: heroe.velocidad,
  };

  return (
    <article className={`${styles.tarjeta} ${seleccionada ? styles.seleccionada : ""}`}>
      <div className={styles.cuerpo}>
        <p className={styles.rol}>
          {heroe.rol} · {heroe.coste} créditos
        </p>
        <h2 className={styles.nombre}>
          <EnlaceHeroe heroe={heroe} />
        </h2>
        <ul>
          {Object.entries(estadisticas).map(([nombre, valor]) => (
            <li key={nombre}>
              {nombre}: {valor}
            </li>
          ))}
        </ul>
        {onReclutar && (
          <button
            type="button"
            className="boton-primario"
            onClick={() => onReclutar(heroe)}
          >
            {seleccionada ? "En el equipo" : "Reclutar"}
          </button>
        )}
      </div>
    </article>
  );
}