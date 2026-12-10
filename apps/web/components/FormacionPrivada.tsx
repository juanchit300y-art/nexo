"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSesion } from "../context/sesion";
import { API_NEXO } from "../lib/config";
import { consultarMision } from "../lib/consultas";
import type { CatalogoWeb, HeroeWeb, MisionWeb } from "../lib/tiposWeb";
import { BriefingMision } from "./BriefingMision";
import { EscenarioEquipo } from "./EscenarioEquipo";
import { FiltrosCatalogo } from "./FiltrosCatalogo";
import { PanelEquipo } from "./PanelEquipo";
import styles from "../app/formacion/[id]/page.module.css";

type MisionGraphQL = {
  nombre: string;
  lugar: { nombre: string };
  heroes: { id: number; nombre: string; rol: string }[];
};

type Props = {
  misionId: number;
  heroesIniciales: HeroeWeb[];
};

// Carga misiones privadas publicadas por una cuenta coordinadora usando su Bearer token.
export function FormacionPrivada({ misionId, heroesIniciales }: Props) {
  const { sesion } = useSesion();
  const [estado, setEstado] = useState<
    | { tipo: "cargando" }
    | { tipo: "no-encontrada" }
    | { tipo: "lista"; mision: MisionWeb; lugar: string; sugeridos: MisionGraphQL["heroes"]; heroes: HeroeWeb[] }
  >({ tipo: "cargando" });

  useEffect(() => {
    if (!sesion?.token) return;
    let cancelado = false;
    const base = API_NEXO.replace(/\/+$/, "");

    Promise.all([
      consultarMision(misionId, sesion.token) as Promise<MisionGraphQL | null>,
      fetch(`${base}/catalogo`, {
        cache: "no-store",
        headers: { Authorization: `Bearer ${sesion.token}` },
      }).then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([misionGraphQL, catalogoRaw]) => {
        if (cancelado) return;
        if (!misionGraphQL) {
          setEstado({ tipo: "no-encontrada" });
          return;
        }
        const catalogo = (catalogoRaw ?? {}) as Partial<CatalogoWeb>;
        const heroes =
          Array.isArray(catalogo.heroes) && catalogo.heroes.length > 0
            ? catalogo.heroes
            : heroesIniciales;
        const misiones = Array.isArray(catalogo.misiones) ? catalogo.misiones : [];
        const detalle: MisionWeb = misiones.find((m) => m.id === misionId) ?? {
          id: misionId,
          nombre: misionGraphQL.nombre,
          presupuesto: 100,
          objetivo: 180,
          rolesRequeridos: ["Vanguardia", "Control"],
          riesgo: "Moderado",
          descripcion: "Misión publicada por coordinación.",
        };
        setEstado({
          tipo: "lista",
          mision: detalle,
          lugar: misionGraphQL.lugar.nombre,
          sugeridos: misionGraphQL.heroes,
          heroes,
        });
      })
      .catch(() => {
        if (!cancelado) setEstado({ tipo: "no-encontrada" });
      });

    return () => {
      cancelado = true;
    };
  }, [misionId, sesion?.token, heroesIniciales]);

  if (!sesion) {
    return (
      <main className={`${styles.pagina} tema-formacion`}>
        <Link href="/" className={styles.volver}>
          ← Volver a la campaña
        </Link>
        <p className="kicker">Misión #{misionId}</p>
        <h1>404 · Misión no encontrada</h1>
        <p className={styles.subtitulo}>
          Si esta misión fue publicada por una cuenta coordinadora, inicia sesión con esa cuenta
          para abrir su formación.
        </p>
        <div>
          <Link href="/ingresar" className="boton-primario">
            Ir a iniciar sesión
          </Link>
        </div>
      </main>
    );
  }

  if (estado.tipo === "cargando") {
    return (
      <main className={`${styles.pagina} tema-formacion`}>
        <p className="kicker">Misión #{misionId}</p>
        <p role="status">Consultando misión de tu cuenta coordinadora…</p>
      </main>
    );
  }

  if (estado.tipo === "no-encontrada") {
    return (
      <main className={`${styles.pagina} tema-formacion`}>
        <Link href="/" className={styles.volver}>
          ← Volver a la campaña
        </Link>
        <p className="kicker">Sector no localizado</p>
        <h1>404 · Misión no encontrada</h1>
        <p className={styles.subtitulo}>
          La misión #{misionId} no existe o pertenece a otra cuenta coordinadora.
        </p>
        <div>
          <Link href="/" className="boton-primario">
            Volver a la campaña
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className={`${styles.pagina} tema-formacion`}>
      <Link href="/" className={styles.volver}>
        ← Volver a la campaña
      </Link>

      <header className={styles.cabecera}>
        <div>
          <p className="kicker">Preparación del escuadrón · {estado.lugar}</p>
          <h1>{estado.mision.nombre}</h1>
          <p className={styles.subtitulo}>
            Recluta tus unidades. Equilibra los roles. Prepara y guarda tu operación.
          </p>
        </div>

        <BriefingMision
          mision={estado.mision}
          lugar={estado.lugar}
          heroesSugeridos={estado.sugeridos}
        />
      </header>

      {estado.sugeridos.length > 0 && (
        <p className={styles.sugeridos}>
          <strong>Sugeridos (GraphQL · {estado.lugar}):</strong>{" "}
          {estado.sugeridos.map((h) => `${h.nombre} (${h.rol})`).join(" · ")}
        </p>
      )}

      <EscenarioEquipo
        heroes={estado.heroes}
        lugar={estado.lugar}
        riesgo={estado.mision.riesgo}
      />

      <div id="arsenal" className={styles.dosColumnas}>
        <section className={styles.arsenal} aria-labelledby="titulo-arsenal">
          <div>
            <p className="kicker">02 / El escuadrón</p>
            <h2 id="titulo-arsenal">Arsenal de héroes</h2>
          </div>
          <FiltrosCatalogo
            heroes={estado.heroes}
            compacto
            presupuestoMaximo={estado.mision.presupuesto}
          />
        </section>

        <PanelEquipo mision={estado.mision} heroes={estado.heroes} />
      </div>
    </main>
  );
}
