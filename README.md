# Fútbol Total

Aplicación Ionic + Angular para seguir una liga de fútbol: marcadores, tabla de posiciones y goleadores. Usa la plantilla `tabs` con tres pestañas y consume datos JSON locales.

## Integrantes

- Geronimo Antonich

## Fuente de datos

No se usa una API externa. Los datos están en archivos JSON dentro de `src/assets/data/`:

| Archivo | Contenido | Tab |
|---|---|---|
| `partidos.json` | Fixture, marcadores y estados | Partidos |
| `posiciones.json` | Tabla de clasificación | Tabla |
| `goleadores.json` | Goleadores y asistencias | Goleadores |

Los registros de partidos y posiciones incluyen la ruta al escudo SVG de cada club en `src/assets/escudos/`: franjas verticales estilizadas con colores representativos. Si una imagen no carga, la interfaz conserva las iniciales como respaldo.

Cada fuente tiene su propio servicio en `src/app/services/` y la ruta base se define en `src/environments/environment.ts` y `src/environments/environment.prod.ts`.

## Cómo ejecutarlo

```bash
npm ci
npm start
```

La app queda disponible en `http://localhost:4200`.

Para verificar el proyecto:

```bash
npm run build
npm run lint
npm test
```

Para generar la app nativa con Capacitor:

```bash
npm run build
npx cap add android
npx cap sync
```

## Capturas de pantalla

### Vista móvil

| Partidos | Tabla | Goleadores |
|---|---|---|
| ![Partidos - móvil](docs/screenshots/captura-partidos-movil.png) | ![Tabla - móvil](docs/screenshots/captura-tabla-movil.png) | ![Goleadores - móvil](docs/screenshots/captura-goleadores-movil.png) |

### Vista de escritorio

| Partidos | Tabla | Goleadores |
|---|---|---|
| ![Partidos - escritorio](docs/screenshots/captura-partidos-escritorio.png) | ![Tabla - escritorio](docs/screenshots/captura-tabla-escritorio.png) | ![Goleadores - escritorio](docs/screenshots/captura-goleadores-escritorio.png) |

### Flujos y estados

| Búsqueda | Filtro en vivo | Voto | Error y reintento |
|---|---|---|---|
| ![Búsqueda](docs/screenshots/flujo-busqueda.png) | ![Filtro](docs/screenshots/flujo-filtro.png) | ![Voto](docs/screenshots/flujo-voto.png) | ![Error](docs/screenshots/flujo-error.png) |

## Originalidad

El proyecto es una idea propia: un tablero de liga de fútbol, distinto de los ejemplos propuestos en la consigna. La organización es propia:

- `src/app/services/`: un servicio por fuente de datos, inyectados por constructor.
- `src/app/models/`: interfaces y tipos del dominio.
- `src/app/partidos/`, `src/app/tabla/` y `src/app/goleadores/`: una carpeta por pestaña.
- `src/assets/data/`: datos locales armados para el proyecto.

Cada pantalla incluye indicador de carga (`ion-skeleton-text`), mensaje de error con botón de reintento, búsqueda o filtros según corresponda, y usa componentes Ionic integrados con los datos.
