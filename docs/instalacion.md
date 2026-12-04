# Instalación de NEXO

- **Gestor elegido:** `npm`
- **Motivo:** Viene integrado por defecto con Node.js sin configuraciones adicionales, ofrece compatibilidad directa en entornos locales y CI/CD, y garantiza instalaciones limpias y reproducibles manteniendo un único lockfile (`package-lock.json`) mediante `npm ci`.

## Instalación reproducible

- **npm:** `npm ci`
- **pnpm:** `pnpm install --frozen-lockfile`
- **Yarn moderno:** `yarn install --immutable`

## Versión de Node utilizada

- `v24.22.0`