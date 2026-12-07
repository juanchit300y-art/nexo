"use client";

export default function ErrorPagina({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="pagina" role="alert">
      <h1>Ocurrió un error</h1>
      <p>{error.message || "No pudimos cargar esta vista."}</p>
      <button type="button" onClick={() => reset()}>
        Reintentar
      </button>
    </main>
  );
}