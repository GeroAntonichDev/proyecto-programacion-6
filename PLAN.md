# Plan de creación — `proyecto-programacion-6` / **Fútbol Total**

## Decisiones fijadas

| Concepto | Valor |
|---|---|
| Base | `GeroAntonichDev/futbol-app` (solo archivos, sin su `.git`) |
| Historial | Limpio: `git init`, commits progresivos y descriptivos |
| Repo | `proyecto-programacion-6`, público, dueño `GeroAntonichDev` |
| App | **Fútbol Total** (`appName`, `<title>`, título del README) |
| Rama principal | `main` |
| Ubicación | `C:\Users\Tupi\Escritorio\proyecto-programacion-6\` |
| Remoto | GitHub API con PAT del usuario; token solo en variable de entorno de la sesión (`GH_TOKEN`), jamás en archivos/commits |
| `IA.md` | Descartado por decisión del usuario: indicador 6 = 0/3; el 5 se sostiene con README |
| Capturas | Chrome headless (`--headless --screenshot --virtual-time-budget`) contra el servidor de Ionic; 3 PNG (una por tab) guardados en el repo |

## Regla de nombres

Antes de nombrar cualquier rama, carpeta, archivo, clase, función, variable, ícono o integrante se le pregunta al usuario. Las preguntas se agrupan al inicio de cada fase.

## Fases

- **Fase 0 ✅** — Copia base sin `.git`, `git init -b main`, configuración de autoría, creación de este `PLAN.md`.
- **Fase 1 ✅** — Repo remoto y commit base → `872bb8e chore: inicializar Fútbol Total desde la base futbol-app`.
- **Fase 2 ✅** — Estructura y navegación → `97aaa58 refactor: renombrar tabs, páginas e íconos propios`.
- **Fase 3 ✅** — Servicios y environments → `93b5f08 refactor: renombrar servicios e inyectar dependencias por constructor`.
- **Fase 4 ✅** — Componentes e integración → `d914f3a refactor: renombrar handlers y usar *ngFor en los listados`.
- **Fase 5 ✅** — Datos JSON: se mantuvieron los nombres y el contenido elegido por el usuario; se validaron los 3 archivos y las URLs.
- **Fase 1 (detalle) — Repo remoto y commit base** → `chore: inicializar Fútbol Total desde la base futbol-app`
  - Preguntar: descripción del repo, nombre del paquete npm, `appId` de Capacitor, nombre en `ionic.config.json`.
  - Crear repo público vía API, `git remote add origin` sin token, ajustar `package.json`, `capacitor.config.ts`, `ionic.config.json`, `src/index.html`. Push.
- **Fase 2 — Estructura y navegación** (indicador 1) → `refactor: renombrar tabs, páginas e íconos propios`
  - Preguntar: etiquetas de tabs, carpetas de página, clases, íconos, archivo/función de íconos.
  - Renombrar módulos/rutas y actualizar `tabs.page.html`, `tabs-routing.module.ts`, `app-routing.module.ts`.
- **Fase 3 — Servicios y environments** (indicador 2) → `refactor: renombrar servicios e inyectar HttpClient por constructor`
  - Preguntar: servicios, métodos, modelos, interfaces y tipo de estado.
  - `inject(HttpClient)` → inyección por constructor; `apiUrl` en ambos environments; `fileReplacements` intacto.
- **Fase 4 — Componentes e integración** (indicador 3) → `refactor: renombrar handlers y usar *ngFor en los listados`
  - Preguntar: variables de estado y handlers de las 3 páginas. Actualizar HTML; `@for` → `*ngFor`; conservar skeletons y botón de reintento.
- **Fase 5 — Datos JSON** → `refactor: renombrar fuentes JSON y actualizar URLs de servicios`
  - Preguntar: nombres de los 3 JSON y ruta en `src/assets/data/`. Validar JSON y modelos.
- **Fase 6 — README y capturas** (indicador 4) → `docs: agregar README con integrantes, ejecución y capturas`
  - Preguntar: integrantes, carpeta y nombres de capturas.
  - Ejecutar `npm start`, capturar cada tab con Chrome headless, guardar PNG y referenciarlos en el README con sección de originalidad.
- **Fase 7 — Verificación y publicación** → `chore: verificar build y publicar`
  - `npm ci`, `npm run build`, `npm run lint`, `npm test`; `git grep` de secretos; push; verificar repo público y commits progresivos.

## Riesgos

- Sin `IA.md`: indicador 6 en 0 y posible impacto estricto en el 5.
- Si el build falla, los indicadores 1–3 se limitan a la mitad según el `.md`.
- Fecha límite: 02/12/26.
