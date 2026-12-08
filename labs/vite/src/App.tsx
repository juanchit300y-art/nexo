import { useReducer, useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { TarjetaHeroe } from "./TarjetaHeroe"; //importo el componente de tarjetaHeroe
import {
  catalogoSchema,
  fixtureCatalogoInvalido,
} from "../../../packages/dominio/esquemas";
import { filtrarHeroes } from "../../../packages/dominio/filtrar"; //funcion para filtrar heroes
import { resumirEquipo } from "../../../packages/dominio/resumir";
import { etiquetaMision } from "../../../packages/dominio/etiqueta";
import { useCatalogo } from "./useCatalogo";
import { equipoReducer } from "../../../packages/dominio/equipoReducer";
import { serializarFiltros } from "../../../packages/dominio/filtros";
import { EstadoCatalogo } from "./EstadoCatalogo";

export function App() {
  const [seleccionado, setSeleccionado] = useState<Heroe | null>(null); //para elegir un heroe
  // guarda la busqueda del usuario - el nombre
  // si abre de otra pestaña arranca con ese texto ya puesto
  const [busqueda, setBusqueda] = useState(
    () => new URLSearchParams(window.location.search).get("nombre") ?? "",
  );

  // pedazo del enlace con los filtros con el nombre
  const consulta = serializarFiltros(busqueda, "");
  // enlace construido con la consulta
  const enlace = `${window.location.pathname}?${consulta}`;

  const [detalleMision, setDetalleMision] = useState<string | null>(null); //para el detalle de la mision que se importa dinamicamente

  // la descarga del catalogo usando useCatalogo.ts
  const apiUrl =
    (import.meta.env.VITE_API_URL ||
      "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1") + "/catalogo";
  const { carga, setCarga, reintentar } = useCatalogo(apiUrl);

  // funcion para simular un fixture invalido como se comportaria el Zod ---------------
  function probarFixtureInvalido() {
    const validado = catalogoSchema.safeParse(fixtureCatalogoInvalido);
    if (!validado.success) {
      setCarga({
        estado: "error",
        mensaje: "Catálogo inválido: coste debe ser número",
      });
    }
  }

  // funcion para reclutar - con modificaciones para usar equipoReducer ----------------------
  // ids es el estado actual, y dispatch es la funcion para mandar ordenes al reducer
  const [ids, dispatch] = useReducer(equipoReducer, []);
  const onReclutar = (heroe: Heroe) => {
    setSeleccionado(heroe);
    dispatch({ tipo: "añadir", id: heroe.id });
  };

  //funcion para ver el detalle de la mision con IMPORT DINAMICO ------------------------------
  async function abrirDetalleMision() {
    const modulo = await import("./detalleMision");
    setDetalleMision(
      modulo.obtenerDetalleMision(etiqueta.nombre, etiqueta.presupuesto),
    );
  }

  // lista de heroes filtrados por BUSQUEDA
  const heroesFiltrados =
    carga.estado === "listo" ? filtrarHeroes(carga.datos, busqueda) : [];

  // derivo los integrantes
  const integrantes =
    carga.estado === "listo"
      ? carga.datos.filter((h) => ids.includes(h.id))
      : [];

  // resumen de estadisticas de resumir.ts, que devuelve coste, potencia y roles
  const resumen = resumirEquipo(integrantes);

  // etiqueta de una mision
  const etiqueta = etiquetaMision({
    nombre: "Apagón en el puerto",
    presupuesto: 0,
  });

  return (
    <main>
      <header>
        <p className="kicker">RETO 04 / MI LABORATORIO</p>
        <h1>NEXO</h1>
        <p>Tu central empieza aquí. Completa cada paso y mira cómo crece.</p>
        <p>Equipo: {ids.length} / 4</p>{" "}
        {/* es el tamaño del equipo (no puede pasar de 4) */}
        <p>
          Misión: {etiqueta.nombre} · Presupuesto: {etiqueta.presupuesto}{" "}
          créditos
        </p>{" "}
        {/* informacion de la mision */}
        {/* boton para ver el detalle de la mision con una funcion con import DINAMICO */}
        <button onClick={abrirDetalleMision}>Ver detalle de misión</button>{" "}
        {detalleMision && <p>{detalleMision}</p>}
      </header>

      {/* el botón para simular un fixture invalido por el ZOD (carga el fixture invalido y el zod lo valida y lanza el error)*/}
      <button className="boton-primario" onClick={probarFixtureInvalido}>Simular catálogo inválido</button>

      {/* conectamos las 5 props de EstadoCatalogo - aparecen como botones con todos los heroes*/}
      <EstadoCatalogo
        estado={carga.estado}
        heroes={heroesFiltrados}
        error={carga.estado === "error" ? carga.mensaje : undefined}
        onReintentar={reintentar}
        onSeleccionar={(id) => {
          const encontrado = heroesFiltrados.find((h) => h.id === id);
          if (encontrado) onReclutar(encontrado);
        }}
      />

      {carga.estado === "cargando" ? (
        <p role="status">Buscando héroes…</p>
      ) : carga.estado === "error" ? (
        <div role="alert">
          <p>{carga.mensaje}</p>
          {/* si hay un error deja el boton reintentar peoveniente de useCatalogo */}
          <button className="boton-primario" onClick={reintentar}>Reintentar</button>
        </div>
      ) : (
        <>
          <h2>{heroesFiltrados.length} héroes disponibles</h2>
          {/* campo para la busqueda */}
          <input
            type="search"
            placeholder="Buscar héroe..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          {/* hace que el filtro de la busqueda aparezca en la URL */}
          <a href={enlace}>Compartir filtros</a>
          <p>
            {resumen.coste} créditos · {resumen.potencia} de potencia
          </p>{" "}
          {/* resumen del equipo */}
          {/* botones para retirar o vaciar integrantes del equipo */}
          {integrantes.length > 0 && (
            <div>
              {integrantes.map((h) => (
                <button
                  key={h.id}
                  onClick={() => dispatch({ tipo: "retirar", id: h.id })}
                >
                  Retirar {h.nombre}
                </button>
              ))}
              <button onClick={() => dispatch({ tipo: "vaciar" })}>
                Vaciar equipo
              </button>
            </div>
          )}
          {/* para que se vea que heroe tengo seleccionado en el momento */}
          {seleccionado && <p>Héroe seleccionado: {seleccionado.nombre}</p>}
          <div className="catalogo">
            {heroesFiltrados.map((heroe) => (
              // añadi el componente de tarjetaHeroe para presentar cada heroe
              <TarjetaHeroe
                key={heroe.id}
                heroe={heroe}
                onReclutar={onReclutar}
              />
            ))}
          </div>
        </>
      )}
    </main>
  );
}
