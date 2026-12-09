import Link from "next/link";
import type { HeroeWeb } from "../lib/tiposWeb";
import { EnlaceHeroe, rutaHeroe } from "./EnlaceHeroe";
import { RetratoHeroe } from "./RetratoHeroe";
import styles from "./TarjetaHeroe.module.css";

type Props = {
  heroe: HeroeWeb;
  seleccionada?: boolean;
  deshabilitarReclutar?: boolean;
  onReclutar?: (heroe: HeroeWeb) => void;
};

// Tarjeta de un héroe del catálogo. Recibe los datos por props; no hace peticiones.
export function TarjetaHeroe({
  heroe,
  seleccionada = false,
  deshabilitarReclutar = false,
  onReclutar,
}: Props) {
  const estadisticas = [
    { nombre: "Fuerza", valor: heroe.fuerza },
    { nombre: "Inteligencia", valor: heroe.inteligencia },
    { nombre: "Velocidad", valor: heroe.velocidad },
  ];

  return (
    <article
      className={`${styles.tarjeta} ${seleccionada ? styles.seleccionada : ""}`}
    >
      <div className={styles.visual}>
        <span className={styles.insigniaRol}>{heroe.rol}</span>
        <RetratoHeroe
          heroe={heroe}
          variante="cuerpo"
          className={styles.figura}
        />
        <Link href={rutaHeroe(heroe.id)} className={styles.enlaceExpediente}>
          Ver expediente ↗
        </Link>
      </div>

      <div className={styles.visual}>
        <span className={styles.insigniaRol}>{heroe.rol}</span>
        <RetratoHeroe heroe={heroe} variante="cuerpo" className={styles.figura} />
        <Link href={rutaHeroe(heroe.id)} className={styles.enlaceExpediente}>
          Ver expediente ↗
        </Link>
      </div>

      <div className={styles.cuerpo}>
        <div className={styles.cabeceraDatos}>
          <div>
            <p className={styles.rol}>{heroe.poder ?? heroe.rol}</p>
            <h3 className={styles.nombre}>
              <EnlaceHeroe heroe={heroe} />
            </h3>
          </div>
          <div className={styles.coste}>
            <span className={styles.costeValor}>{heroe.coste}</span>
            <span className={styles.costeEtiqueta}>créditos</span>
          </div>
        </div>

        <ul className={styles.barras}>
          {estadisticas.map(({ nombre, valor }) => (
            <li key={nombre} className={styles.barraItem}>
              <div className={styles.barraTexto}>
                <span>{nombre}</span>
                <strong>{valor}</strong>
              </div>
              <div className={styles.pista} aria-hidden="true">
                <span
                  className={styles.relleno}
                  style={{ width: `${Math.min(100, Math.max(0, valor))}%` }}
                />
              </div>
            </li>
          ))}
        </ul>

        {onReclutar && (
          <div className={styles.pieAccion}>
            {seleccionada ? (
              <button
                type="button"
                className={styles.botonRetirar}
                aria-pressed="true"
                onClick={() => onReclutar(heroe)}
              >
                ✓ En formación · Retirar
              </button>
            ) : (
              <button
                type="button"
                className={`boton-primario ${styles.botonCompleto} ${
                  deshabilitarReclutar ? styles.botonDeshabilitado : ""
                }`}
                disabled={deshabilitarReclutar}
                onClick={() => onReclutar(heroe)}
              >
                + Reclutar agente
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
