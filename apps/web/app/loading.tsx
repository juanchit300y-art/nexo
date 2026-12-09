import styles from "./estado.module.css";

export default function Cargando() {
  return (
    <main className={styles.pagina}>
      <p className="kicker">Sincronizando central</p>
      <p role="status">Cargando central NEXO…</p>
    </main>
  );
}
