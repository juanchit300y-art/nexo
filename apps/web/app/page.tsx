import Image from "next/image";
import Link from "next/link";
import { ListaMisiones } from "../components/ListaMisiones";
import { cargarCatalogoServidor } from "../lib/catalogoServidor";
import { API_NEXO } from "../lib/config";
import { IMAGEN_PORTADA, type CatalogoWeb } from "../lib/tiposWeb";
import styles from "./page.module.css";

// Campaña: portada y misiones. Es un componente de servidor.
export default async function Campana() {
  const datos = (await cargarCatalogoServidor(
    API_NEXO,
  )) as Partial<CatalogoWeb>;
  const heroes = Array.isArray(datos.heroes) ? datos.heroes : [];
  const misiones = Array.isArray(datos.misiones) ? datos.misiones : [];
  const lugares = Array.isArray(datos.lugares) ? datos.lugares : [];
  const primeraMision = misiones[0]?.id ?? 1;

  return (
    <main>
      <section className={styles.portada} aria-labelledby="titulo-portada">
        <Image
          src={IMAGEN_PORTADA}
          alt="Escuadrón de guardianes observando Ciudad Nexo"
          fill
          priority
          sizes="(max-width: 1440px) 100vw, 1440px"
          className={styles.imagenPortada}
        />
        <div className={styles.velo} aria-hidden="true" />

        <div className={styles.portadaContenido}>
          <p className="kicker">Ciudad Nexo / Sector 07</p>
          <h1 id="titulo-portada" className={styles.titulo}>
            El mañana necesita <em>un equipo.</em>
          </h1>
          <p className={styles.subtitulo}>
            Elige a quienes harán la diferencia. Forma tu escuadrón, equilibra
            sus roles y protege la ciudad.
          </p>
          <div className={styles.accionesPortada}>
            <a href="#misiones" className="boton-primario">
              Elegir una misión ↓
            </a>
            <Link
              href={`/formacion/${primeraMision}`}
              className={styles.enlaceSecundario}
            >
              Ir directo a la primera misión →
            </Link>
          </div>
        </div>

        <div className={styles.piePortada}>
          <span>01 / Protocolo amanecer</span>
          <span>
            {heroes.length} agentes · {misiones.length} misiones
          </span>
        </div>
      </section>

      <div className={styles.cinta}>
        <span className={styles.cintaEtiqueta}>Un universo original</span>
        <p className={styles.cintaLema}>
          Distintos poderes. Un mismo propósito.
        </p>
        <span className={styles.cintaEtiqueta}>Reto 04 / Frontend</span>
      </div>

      <section
        id="misiones"
        className={styles.seccionMisiones}
        aria-labelledby="titulo-misiones"
      >
        <div className={styles.cabeceraSeccion}>
          <div>
            <p className="kicker">01 / El objetivo</p>
            <h2 id="titulo-misiones">La ciudad no espera.</h2>
          </div>
          <p className={styles.notaSeccion}>
            Conoce el objetivo y sus condiciones. Abre una misión para revisar
            el briefing o empezar a reclutar tu escuadrón.
          </p>
        </div>

        <ListaMisiones misiones={misiones} lugares={lugares} />
      </section>
    </main>
  );
}
