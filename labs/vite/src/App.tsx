import { useEffect, useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import {TarjetaHeroe} from "./TarjetaHeroe" //importo el componente de tarjetaHeroe
import { type EstadoCarga, esObjeto } from "../../../packages/dominio/estado"; 
import { catalogoSchema, fixtureCatalogoInvalido } from "../../../packages/dominio/esquemas";
import { filtrarHeroes } from "../../../packages/dominio/filtrar"; //funcion para filtrar heroes
import { resumirEquipo } from "../../../packages/dominio/resumir";
import { reclutar } from "../../../packages/dominio/reclutar";
import { etiquetaMision } from "../../../packages/dominio/etiqueta";

export function App() {
  const [carga, setCarga] = useState<EstadoCarga<Heroe[]>>({ estado: "cargando" });
  const [intento, setIntento] = useState(0);
  const [seleccionado, setSeleccionado] = useState<Heroe | null>(null); //para elegir un heroe
  const [busqueda, setBusqueda] = useState(""); //guarda lo que el usuario escribe en la busqueda
  const [detalleMision, setDetalleMision] = useState<string | null>(null); //para el detalle de la mision que se importa dinamicamente

  // funcion para simular un fixture invalido como se comportaria el Zod ---------------
  function probarFixtureInvalido() {
    const validado = catalogoSchema.safeParse(fixtureCatalogoInvalido);
    if (!validado.success) {
      setCarga({ estado: "error", mensaje: "Catálogo inválido: coste debe ser número" });
    }
  }

  // funcion para reclutar -----------------------
  const [equipo, setEquipo] = useState<Heroe[]>([]); //dice que voy a guardar objetos heroe partiendo de []
  const onReclutar = (heroe: Heroe) => {
    setSeleccionado(heroe); //me selecciona el heroe par que aparezca como heroe seleccionado
    setEquipo((actual) => reclutar(actual, heroe)) //y lo agrega al equipo
  }

  //funcion para ver el detalle de la mision con IMPORT DINAMICO ------------------------------ 
  async function abrirDetalleMision() {
    const modulo = await import("./detalleMision");
    setDetalleMision(modulo.obtenerDetalleMision(etiqueta.nombre, etiqueta.presupuesto));
  }


  useEffect(() => {

    const controller = new AbortController();
    setCarga({ estado: "cargando" });
    
    fetch((import.meta.env.VITE_API_URL || "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1") + "/catalogo", { signal: controller.signal })
      
      .then(r => { if (!r.ok) throw new Error("No pudimos cargar los héroes"); return r.json(); })
      
        // antes solo miraba si datos.heroes era un array, ahora valido todo el contenido con safeParse
      .then((datos: unknown) => { 
        if (!esObjeto(datos)) throw new Error("Respuesta inválida");
        const validado = catalogoSchema.safeParse(datos);
        if (!validado.success) throw new Error("Catálogo inválido");
        setCarga({ estado: "listo", datos: validado.data.heroes }); })

      .catch(e => { if (!controller.signal.aborted) setCarga({ estado: "error", mensaje: String(e) }); })
    return () => controller.abort();
  }, [intento]);

  // lista de heroes filtrados por BUSQUEDA
  const heroesFiltrados = carga.estado === "listo"
    ? filtrarHeroes(carga.datos, busqueda)
    : [];

  // resumen de estadisticas de resumir.ts, que devuelve coste, potencia y roles
  const resumen = resumirEquipo(carga.estado === "listo" ? carga.datos.slice(0,3) : []);

  // etiqueta de una mision
  const etiqueta = etiquetaMision({ nombre: "Apagón en el puerto", presupuesto: 0 });

  return <main>
    
    <header><p>RETO 04 / MI LABORATORIO</p><h1>NEXO</h1><p>Tu central empieza aquí. Completa cada paso y mira cómo crece.</p>
      <p>Equipo: {equipo.length} / 4</p> {/* es el tamaño del equipo (no puede pasar de 4) */}
      <p>Misión: {etiqueta.nombre} · Presupuesto: {etiqueta.presupuesto} créditos</p> {/* informacion de la mision */}
      {/* boton para ver el detalle de la mision con una funcion con import DINAMICO */}
      <button onClick={abrirDetalleMision}>Ver detalle de misión</button> {detalleMision && <p>{detalleMision}</p>}
    </header>
    
    {/* el botón para simular un fixture invalido por el ZOD (carga el fixture invalido y el zod lo valida y lanza el error)*/}
    <button onClick={probarFixtureInvalido}>Simular catálogo inválido</button>
    
    {carga.estado === "cargando" ? <p role="status">Buscando héroes…</p> : carga.estado === "error" ? <div role="alert"><p>{carga.mensaje}</p><button onClick={() => setIntento(n => n + 1)}>Reintentar</button></div> : <>
      <h2>{heroesFiltrados.length} héroes disponibles</h2>
      
      {/* campo para la busqueda */}
      <input
        type="search"
        placeholder="Buscar héroe..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      <p>{resumen.coste} créditos · {resumen.potencia} de potencia</p>

      {/* para que se vea que heroe tengo seleccionado en el momento */}
      {seleccionado && <p>Héroe seleccionado: {seleccionado.nombre}</p>} 
      <div className="catalogo">{heroesFiltrados.map(heroe => (
        // añadi el componente de tarjetaHeroe para presentar cada heroe
        <TarjetaHeroe
          key={heroe.id}
          heroe={heroe}
          onReclutar={onReclutar}
        />
      ))}
      </div>
      
    </>}
  </main>;
}
