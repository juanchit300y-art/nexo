"use client";
import { useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";
import { serializarFiltros } from "../../../packages/dominio/filtros";
import { TarjetaHeroe } from "./TarjetaHeroe";

// Búsqueda por nombre y filtro por rol. Es un componente cliente: agrega "use client"
// cuando uses estado. Los filtros se guardan en la URL para poder compartirlos.
export function FiltrosCatalogo({ heroes = [] }: { heroes?: Heroe[] }) {
  const [nombre, setNombre] = useState("");
  const [rol, setRol] = useState("");

  const rolesDisponibles = Array.from(new Set(heroes.map((h) => h.rol)));
  const visibles = filtrarHeroes(heroes, nombre).filter((h) =>
    rol ? h.rol === rol : true
  );
  const consulta = serializarFiltros(nombre, rol);

  return (
    <section>
      <div>
        <input
          type="search"
          placeholder="Buscar héroe..."
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <select value={rol} onChange={(e) => setRol(e.target.value)}>
          <option value="">Todos los roles</option>
          {rolesDisponibles.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
        <a href={`/catalogo?${consulta}`}>Compartir filtros</a>
      </div>

      <p>{visibles.length} héroes disponibles</p>

      {visibles.length === 0 ? (
        <p>Sin héroes</p>
      ) : (
        <div className="rejilla">
          {visibles.map((heroe) => (
            <TarjetaHeroe key={heroe.id} heroe={heroe} />
          ))}
        </div>
      )}
    </section>
  );
}
