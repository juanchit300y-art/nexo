"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { equipoSchema } from "../lib/formulario";
import { crearEquipo } from "../lib/operaciones";
import { useSesion } from "../context/sesion";
import { interpretarEquipo } from "../lib/respuestaEquipo";

type DatosFormulario = z.infer<typeof equipoSchema>;

export function FormularioEquipo() {
  const { sesion } = useSesion();
  const [errorServidor, setErrorServidor] = useState("");
  const [mensajeOk, setMensajeOk] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<DatosFormulario>({
    resolver: zodResolver(equipoSchema),
    defaultValues: {
      nombre: "",
      integrantes: [1, 2],
    },
  });

  const integrantes = watch("integrantes");

  function agregarPuesto() {
    if (integrantes.length < 4) {
      setValue("integrantes", [...integrantes, integrantes.length + 1], { shouldValidate: true });
    }
  }

  function quitarPuesto(indice: number) {
    const copia = integrantes.filter((_, i) => i !== indice);
    setValue("integrantes", copia, { shouldValidate: true });
  }

  async function onSubmit(datos: DatosFormulario) {
    setErrorServidor("");
    setMensajeOk("");
    if (!sesion) {
      setErrorServidor("Debes iniciar sesión en /ingresar para guardar el equipo.");
      return;
    }
    try {
        const respuesta = await crearEquipo(sesion.token, datos);
        const interpretado = interpretarEquipo(respuesta);
        if (!interpretado.ok) {
        setErrorServidor(`Error de formato: ${interpretado.error}`);
        return;
        }
        const { equipo } = interpretado;
        setMensajeOk(
        `Equipo "${equipo.nombre}" guardado (ID ${equipo.id} · coste ${equipo.coste} · potencia ${equipo.potencia}).`
        );
    } catch (err) {
      setErrorServidor(err instanceof Error ? err.message : "Error al guardar el equipo");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div>
        <label htmlFor="nombre-equipo">Nombre del equipo</label>
        <input id="nombre-equipo" type="text" {...register("nombre")} />
        {errors.nombre && <p role="alert">{errors.nombre.message}</p>}
      </div>

      <fieldset>
        <legend>Integrantes (IDs de 2 a 4 héroes)</legend>
        {integrantes.map((_, indice) => (
          <div key={indice}>
            <label htmlFor={`integrante-${indice}`}>Puesto {indice + 1}</label>
            <input
              id={`integrante-${indice}`}
              type="number"
              {...register(`integrantes.${indice}`, { valueAsNumber: true })}
            />
            <button type="button" onClick={() => quitarPuesto(indice)}>
              Quitar
            </button>
          </div>
        ))}
        <button type="button" onClick={agregarPuesto} disabled={integrantes.length >= 4}>
          Añadir integrante
        </button>
        {errors.integrantes?.message && <p role="alert">{errors.integrantes.message}</p>}
        {errors.integrantes?.root?.message && <p role="alert">{errors.integrantes.root.message}</p>}
      </fieldset>

      {errorServidor && <p role="alert">{errorServidor}</p>}
      {mensajeOk && <p role="status">{mensajeOk}</p>}

      <button type="submit" className="boton-primario" disabled={isSubmitting}>
        {isSubmitting ? "Guardando…" : "Guardar equipo"}
      </button>
    </form>
  );
}