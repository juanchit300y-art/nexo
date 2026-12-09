import Link from "next/link";
import styles from "./estado.module.css";

export default function NoEncontrado() {
  return (
    <main className={styles.pagina}>
      <p className="kicker">Sector no localizado</p>
      <h1>404 · Recurso no encontrado</h1>
      <p>La ruta o expediente que buscas no existe en NEXO.</p>
      <Link href="/catalogo" className="boton-primario">
        Volver al catálogo
      </Link>
    </main>
  );
}
