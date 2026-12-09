# NEXO · Central de héroes (Reto 4)

Aplicación web para explorar héroes, formar escuadrones respetando presupuesto, potencia y roles obligatorios, gestionar equipos persistentes y coordinar misiones contra la API docente de NEXO v2.

- **Producción (Vercel):** https://nexo-kohl-nine.vercel.app
- **API docente v2:** https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2

## Requisitos

- Node.js 22.12 o superior
- npm

## Variables de entorno

Consulta [.env.example](./.env.example). Para ejecutar `apps/web` en local, crea `apps/web/.env.local` con:

```env
NEXT_PUBLIC_NEXO_API=https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2
```

## Cómo ejecutar el proyecto

### 1. Aplicación principal Next.js (`apps/web`)
```bash
cd apps/web
npm ci
npm run dev
```
Abre `http://localhost:3000`. Rutas principales:
- `/` — Campaña: portada (`next/image`), misiones SSR y diálogo de briefing.
- `/catalogo` — Arsenal de 18 héroes con búsqueda, filtros por rol, ordenamiento y filtros compartibles en URL.
- `/heroes/[id]` — Expediente individual con atributos, potencia media y reclutamiento.
- `/formacion/[id]` — Formación de escuadrón con tema dorado (`.tema-formacion`), cuartel de 4 puestos, planificador en vivo (`resumirEquipo`), briefing GraphQL y guardado/asignación.
- `/ingresar` — Registro e inicio de sesión (token en memoria, limpieza automática en `401`).
- `/equipos` — CRUD de equipos (`GET`, `PATCH`, `PUT`, `DELETE` con manejo de `204` y `409`) y gestión de asignaciones.
- `/coordinacion` — Publicación de misiones (`POST /misiones`, protegida por rol `coordinador` con rechazo `403`).

### 2. Laboratorio Vite, pruebas y calidad (raíz)
```bash
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npm run dev
```

### 3. Laboratorio aislado de Signals (`labs/signals`)
```bash
cd labs/signals
npm ci
npm run build
```

## Estructura del repositorio

```text
nexo-taller/
  apps/web/          Aplicación final Next.js App Router (desplegada en Vercel)
  packages/dominio/  Tipos y lógica pura compartida (filtros, reducer, resumen, Zod, normalizarIds)
  packages/estilos/  Sistema de tokens CSS (primitivos, escalas, semánticos, base y contraste WCAG)
  labs/vite/         Laboratorio React + Vite (pasos 1–14 y consumo de potencia.wasm)
  labs/signals/      Laboratorio aislado de reactividad con Preact Signals
  wasm/              Módulo WebAssembly (potencia.wat)
  tests/             Pruebas unitarias Vitest (reducer, contraste WCAG, WASM, normalizarIds) y E2E Playwright
  scripts/           Prueba de humo contra producción (comprobarPublicacion.ts)
  docs/              Evidencias, despliegue, instalación, uso de IA y guion de sustentación
```

## Documentación de entrega

- [Matriz de 29 evidencias](./docs/evidencias.md)
- [Despliegue, prueba de humo y rollback](./docs/despliegue.md)
- [Guion de demostración (5 minutos)](./docs/demostracion.md)
- [Registro de desarrollo asistido por IA](./docs/ia.md)
- [Instalación y versiones](./docs/instalacion.md)