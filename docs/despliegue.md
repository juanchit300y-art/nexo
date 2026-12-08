## Publicación · NEXO

Proveedor de frontend/servidor: Vercel (Next.js App Router, Root Directory apps/web)

Base persistente: API docente NEXO v2 (https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2)

URL HTTPS: https://nexo-kohl-nine.vercel.app

Variables por entorno (solo nombres): NEXT_PUBLIC_NEXO_API

Migraciones aplicadas: Gestionadas por la API docente v2 (no se despliega base propia).


## Prueba de humo

Script scripts/comprobarPublicacion.ts: { lista: true, frontend: 200, api: 200 }

Ruta directa /catalogo: Responde 200 y renderiza los 18 héroes por SSR.

Ruta directa /heroes/1 y /formacion/1: Responden 200 al abrir y recargar directamente.

Iniciar sesión (/ingresar): Conecta con POST /auth/login y muestra el usuario en cabecera.

Cerrar sesión: Revoca el token con POST /auth/logout (204) y las escrituras posteriores son rechazadas (401).

## Rollback

Cómo restaurar la versión anterior en Vercel:
- Abrir el proyecto en Vercel → pestaña Deployments.
- Seleccionar el último despliegue verde anterior en producción.
- Abrir el menú ⋯ → Instant Rollback y confirmar.

Compatibilidad de base de datos: La API docente v2 mantiene contrato estable, por lo que el rollback del frontend no requiere revertir migraciones.

Resultado de ensayo: Se verificó el procedimiento en Vercel Deployments y la comprobación posterior con comprobarPublicacion.