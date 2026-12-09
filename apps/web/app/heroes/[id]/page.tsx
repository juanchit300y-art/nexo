import Link from "next/link";
import { notFound } from "next/navigation";
import { BotonReclutarHeroe } from "../../../components/BotonReclutarHeroe";
import { RetratoHeroe } from "../../../components/RetratoHeroe";
import { obtenerHeroe } from "../../../lib/servicios";
import { potenciaHeroe, type HeroeWeb } from "../../../lib/tiposWeb";
import styles from "./page.module.css";

type Props = {
  params: Promise<{ id: string }>;
};

// Expediente de un héroe. La ruta funciona al abrirla o recargarla directamente.
export default async function ExpedienteHeroe({ params }: Props) {
  const { id } = await params;
  const numeroId = Number(id);
  if (!Number.isInteger(numeroId) || numeroId <= 0) {
    notFound();
  }

  let heroe: HeroeWeb;
  try {
    heroe = (await obtenerHeroe(numeroId)) as HeroeWeb;
  } catch (e) {
    const err = e as Error & { status?: number };
    if (err.status === 404) {
      notFound();
    }
    throw e;
  }

  const estadisticas = [
    { nombre: "Fuerza", valor: heroe.fuerza },
    { nombre: "Inteligencia", valor: heroe.inteligencia },
    { nombre: "Velocidad", valor: heroe.velocidad },
  ];

  return (
    <main className={styles.pagina}>
      <Link href="/catalogo" className={styles.volver}>
        ← Volver al catálogo
      </Link>

      <article className={styles.expediente}>
        <div className={styles.escenaFigura}>
          <RetratoHeroe
            heroe={heroe}
            variante="cuerpo"
            className={styles.figura}
          />
        </div>

        <div className={styles.info}>
          <div className={styles.cabeceraHeroe}>
            <p className="kicker">
              Expediente #{heroe.id} · {heroe.rol}
            </p>
            <h1>{heroe.nombre}</h1>
            <div className={styles.etiquetas}>
              <span className={styles.etiqueta}>Rol: {heroe.rol}</span>
              {heroe.poder && (
                <span className={styles.etiqueta}>Poder: {heroe.poder}</span>
              )}
            </div>
          </div>

          {heroe.descripcion && (
            <p className={styles.descripcion}>{heroe.descripcion}</p>
          )}

          <dl className={styles.resumenCifras}>
            <div className={styles.cifra}>
              <dt>Coste</dt>
              <dd>{heroe.coste} cr.</dd>
            </div>
            <div className={styles.cifra}>
              <dt>Potencia media</dt>
              <dd>{potenciaHeroe(heroe)} pts</dd>
            </div>
          </dl>

          <section className={styles.estadisticas} aria-label="Atributos">
            <h2>Estadísticas</h2>
            <ul className={styles.barras}>
              {estadisticas.map(({ nombre, valor }) => (
                <li key={nombre} className={styles.barraItem}>
                  <div className={styles.barraEncabezado}>
                    <span>{nombre}</span>
                    <strong>{valor} / 100</strong>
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
          </section>

          <BotonReclutarHeroe heroeId={heroe.id} />
        </div>
      </article>
    </main>
  );
}
