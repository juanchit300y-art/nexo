import { useEffect, useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import {TarjetaHeroe} from "./TarjetaHeroe" //importo el componente de tarjetaHeroe
import { type EstadoCarga, esObjeto } from "../../../packages/dominio/estado"; 
import { catalogoSchema, fixtureCatalogoInvalido } from "../../../packages/dominio/esquemas";

export function App() {
  const [carga, setCarga] = useState<EstadoCarga<Heroe[]>>({ estado: "cargando" });
  const [intento, setIntento] = useState(0);
  const [seleccionado, setSeleccionado] = useState<Heroe | null>(null);

  // funcion para simular un fixture invalido como se comportaria el Zod
  function probarFixtureInvalido() {
    const validado = catalogoSchema.safeParse(fixtureCatalogoInvalido);
    if (!validado.success) {
      setCarga({ estado: "error", mensaje: "Catálogo inválido: coste debe ser número" });
    }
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


  return <main>
    <header><p>RETO 04 / MI LABORATORIO</p><h1>NEXO</h1><p>Tu central empieza aquí. Completa cada paso y mira cómo crece.</p></header>
    
    {/* el botón para simular un fixture invalido por el ZOD (carga el fixture invalido y el zod lo valida y lanza el error)*/}
    <button onClick={probarFixtureInvalido}>Simular catálogo inválido</button>
    
    {carga.estado === "cargando" ? <p role="status">Buscando héroes…</p> : carga.estado === "error" ? <div role="alert"><p>{carga.mensaje}</p><button onClick={() => setIntento(n => n + 1)}>Reintentar</button></div> : <>
      <h2>{carga.datos.length} héroes disponibles</h2>
      {/* para que se vea que heroe tengo seleccionado en el momento */}
      {seleccionado && <p>Héroe seleccionado: {seleccionado.nombre}</p>} 
      <div className="catalogo">{carga.datos.map(heroe => (
        // añadi el componente de tarjetaHeroe para presentar cada heroe
        <TarjetaHeroe
          key={heroe.id}
          heroe={heroe}
          onReclutar={setSeleccionado}
        />
      ))}
      </div>
      
    </>}
  </main>;
}
