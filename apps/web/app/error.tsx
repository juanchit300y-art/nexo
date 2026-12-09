"use client";

import styles from "./estado.module.css";

export default function ErrorPagina({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className={styles.pagina} role="alert">
      <p className="kicker">Interrupción de señal</p>
      <h1>Conexión interrumpida</h1>
      <p>{error.message || "No pudimos cargar esta vista."}</p>
      <button type="button" className="boton-primario" onClick={() => reset()}>
        Reintentar
      </button>
    </main>
  );
}
