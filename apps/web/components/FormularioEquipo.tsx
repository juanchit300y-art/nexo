"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEquipo } from "../context/equipo";
import { useSesion } from "../context/sesion";
import { asignarEquipo } from "../lib/consultas";
import { equipoSchema } from "../lib/formulario";
import { crearEquipo } from "../lib/operaciones";
import { interpretarEquipo, type Equipo } from "../lib/respuestaEquipo";
import styles from "./FormularioEquipo.module.css";

type DatosFormulario = z.infer<typeof equipoSchema>;

type Props = {
  misionId?: number;
};

export function FormularioEquipo({ misionId }: Props) {
  const { sesion, limpiarSesion } = useSesion();
  const { ids } = useEquipo();
  const [errorServidor, setErrorServidor] = useState("");
  const [mensajeOk, setMensajeOk] = useState("");
  const [equipoGuardado, setEquipoGuardado] = useState<Equipo | null>(null);
  const [asignando, setAsignando] = useState(false);
  const [mensajeAsignacion, setMensajeAsignacion] = useState("");
  const [errorAsignacion, setErrorAsignacion] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<DatosFormulario>({
    resolver: zodResolver(equipoSchema),
    defaultValues: {
      nombre: "",
      integrantes: ids,
    },
  });

  useEffect(() => {
    setValue("integrantes", ids, { shouldValidate: ids.length > 0 });
  }, [ids, setValue]);

  async function onSubmit(datos: DatosFormulario) {
    setErrorServidor("");
    setMensajeOk("");
    setMensajeAsignacion("");
    setErrorAsignacion("");
    setEquipoGuardado(null);

    if (!sesion) {
      setErrorServidor(
        "Debes iniciar sesión en /ingresar para guardar el equipo.",
      );
      return;
    }

    try {
      const respuesta = await crearEquipo(sesion.token, {
        nombre: datos.nombre.trim(),
        integrantes: datos.integrantes,
      });
      const interpretado = interpretarEquipo(respuesta);
      if (!interpretado.ok) {
        setErrorServidor(`Error de formato: ${interpretado.error}`);
        return;
      }
      const { equipo } = interpretado;
      setEquipoGuardado(equipo);
      setMensajeOk(
        `Equipo guardado: «${equipo.nombre}» (ID ${equipo.id} · coste ${equipo.coste} cr. · potencia ${equipo.potencia} pts).`,
      );
    } catch (err) {
      const e = err as Error & { status?: number };
      if (e.status === 401) {
        limpiarSesion();
        setErrorServidor(
          "Tu sesión expiró o fue revocada (HTTP 401). Vuelve a ingresar.",
        );
      } else {
        setErrorServidor(
          err instanceof Error ? err.message : "Error al guardar el equipo",
        );
      }
    }
  }

  async function manejarAsignarMision() {
    if (!sesion || !equipoGuardado || !misionId) return;
    setErrorAsignacion("");
    setMensajeAsignacion("");
    setAsignando(true);
    try {
      const asignacion = (await asignarEquipo(sesion.token, {
        equipoId: equipoGuardado.id,
        misionId,
      })) as { id: number; equipoId: number; misionId: number };
      setMensajeAsignacion(
        `Asignación #${asignacion.id} registrada por GraphQL: equipo #${asignacion.equipoId} → misión #${asignacion.misionId}.`,
      );
    } catch (err) {
      const e = err as Error & { status?: number };
      if (e.status === 401) {
        limpiarSesion();
        setErrorAsignacion(
          "Tu sesión expiró o fue revocada (HTTP 401). Vuelve a ingresar.",
        );
      } else {
        setErrorAsignacion(
          err instanceof Error
            ? err.message
            : "No se pudo asignar el equipo a la misión",
        );
      }
    } finally {
      setAsignando(false);
    }
  }

  const errorIntegrantes =
    errors.integrantes?.message ?? errors.integrantes?.root?.message ?? "";

  return (
    <form
      className={styles.formulario}
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <div className={styles.campo}>
        <label htmlFor="nombre-equipo">Nombre del equipo</label>
        <input
          id="nombre-equipo"
          type="text"
          placeholder="Ej. Escuadrón Aurora"
          {...register("nombre")}
        />
        {errors.nombre && (
          <p className={styles.error} role="alert">
            {errors.nombre.message}
          </p>
        )}
      </div>

      {errorIntegrantes && (
        <p className={styles.error} role="alert">
          {errorIntegrantes}
        </p>
      )}

      {!sesion && (
        <p className={styles.avisoSesion}>
          Para guardar en la API, primero{" "}
          <Link href="/ingresar">inicia sesión o regístrate</Link>.
        </p>
      )}

      {errorServidor && (
        <p className={styles.error} role="alert">
          {errorServidor}
        </p>
      )}

      {mensajeOk && (
        <p className={styles.estadoOk} role="status">
          {mensajeOk}
        </p>
      )}

      <button
        type="submit"
        className={`boton-primario ${styles.botonAncho}`}
        disabled={isSubmitting}
      >
        {isSubmitting ? "Guardando…" : "Guardar equipo"}
      </button>

      {equipoGuardado && misionId && (
        <>
          <button
            type="button"
            className={styles.botonSecundario}
            disabled={asignando}
            onClick={manejarAsignarMision}
          >
            {asignando
              ? "Asignando…"
              : "Asignar equipo a esta misión (GraphQL)"}
          </button>

          {errorAsignacion && (
            <p className={styles.error} role="alert">
              {errorAsignacion}
            </p>
          )}
          {mensajeAsignacion && (
            <p className={styles.estadoOk} role="status">
              {mensajeAsignacion}
            </p>
          )}

          <Link href="/equipos" className={styles.enlaceEquipos}>
            Ver y gestionar en Mis equipos →
          </Link>
        </>
      )}
    </form>
  );
}
