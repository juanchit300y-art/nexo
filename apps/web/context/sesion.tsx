"use client";

import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Usuario = {
  id: number;
  usuario: string;
  rol: "operador" | "coordinador";
};
export type Sesion = { token: string; expiraEn: string; usuario: Usuario };

type ValorSesion = {
  sesion: Sesion | null;
  guardarSesion: (sesion: Sesion) => void;
  limpiarSesion: () => void;
};

const CLAVE_SESION = "nexo_sesion_tab";
const oyentes = new Set<() => void>();
let respaldoMemoria: string | null = null;

function notificar() {
  for (const fn of oyentes) fn();
}

function suscribir(oyente: () => void) {
  oyentes.add(oyente);
  return () => {
    oyentes.delete(oyente);
  };
}

function leerCrudo(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage.getItem(CLAVE_SESION) ?? respaldoMemoria;
  } catch {
    return respaldoMemoria;
  }
}

function guardarEnTab(sesion: Sesion) {
  const serializado = JSON.stringify(sesion);
  respaldoMemoria = serializado;
  try {
    window.sessionStorage.setItem(CLAVE_SESION, serializado);
  } catch {
    // Si sessionStorage no está disponible, se mantiene solo en respaldoMemoria.
  }
  notificar();
}

function limpiarEnTab() {
  respaldoMemoria = null;
  try {
    window.sessionStorage.removeItem(CLAVE_SESION);
  } catch {
    // Ignorar
  }
  notificar();
}

const SesionContext = createContext<ValorSesion | null>(null);

// Conserva la sesión únicamente en la pestaña actual (sessionStorage), nunca en
// localStorage ni cookies, para sobrevivir navegaciones completas y limpiarse al salir.
export function SesionProveedor({ children }: { children: ReactNode }) {
  const crudo = useSyncExternalStore(suscribir, leerCrudo, () => null);

  const sesion = useMemo<Sesion | null>(() => {
    if (!crudo) return null;
    try {
      return JSON.parse(crudo) as Sesion;
    } catch {
      return null;
    }
  }, [crudo]);

  const valor = useMemo<ValorSesion>(
    () => ({
      sesion,
      guardarSesion: guardarEnTab,
      limpiarSesion: limpiarEnTab,
    }),
    [sesion],
  );

  return (
    <SesionContext.Provider value={valor}>{children}</SesionContext.Provider>
  );
}

export function useSesion() {
  const valor = useContext(SesionContext);
  if (!valor) throw new Error("useSesion se usa dentro de <SesionProveedor>.");
  return valor;
}
