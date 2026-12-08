## Demostración de cinco minutos · NEXO

0:00 · Problema y arquitectura: Monorepo con packages/dominio, labs/vite, labs/signals, wasm y app final Next.js (apps/web) consumiendo la API docente v2.

1:00 · Catálogo, estados y accesibilidad: SSR con cargarCatalogoServidor, filtros compartibles (URLSearchParams), expediente /heroes/[id] con 404 y navegación por teclado.

2:00 · Equipo, validación y persistencia: Reducer inmutable, React Hook Form + Zod (equipoSchema), interpretarEquipo y CRUD REST / GraphQL.

3:00 · Autorización y pruebas negativas: Login/registro con Bearer token en memoria, cierre de sesión (204), rechazo 401/403 y pruebas unitarias Vitest.

4:00 · Performance, WASM y despliegue: Caché versionada (cacheCatalogo), paridad potencia.wasm + fallback JS, GitHub Actions CI y despliegue HTTPS en Vercel (https://nexo-kohl-nine.vercel.app).

Feedback recibido: Detectar error de ESLint en CI (tsconfigRootDir por labs/signals) y mejorar la integración visual en apps/web.

Mejora aplicada: Configuración de ignores y tsconfigRootDir en eslint.config.js pasando CI de rojo a verde, y aplicación del sistema de tokens CSS (pasos 30–36).

Licencias y procedencia de recursos: Arte de héroes y API proporcionados por la docente (Universidad de Caldas, Reto 4 NEXO); dependencias open-source MIT/Apache-2.0.