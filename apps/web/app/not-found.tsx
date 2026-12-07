import Link from "next/link";

export default function NoEncontrado() {
  return (
    <main className="pagina">
      <h1>404 · Recurso no encontrado</h1>
      <p>La ruta o expediente que buscas no existe en NEXO.</p>
      <Link href="/catalogo">Volver al catálogo</Link>
    </main>
  );
}