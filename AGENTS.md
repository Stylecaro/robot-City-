# AGENTS.md — notas de entorno

Monorepo de la Ciudad Robot: `frontend/` (React + Vite + Three.js), `backend/` (Express + Socket.IO),
`ai-engine/` (Python) y varios proyectos Unity que no se ejecutan aquí.

## Cómo se levanta la app

```bash
docker compose -f docker-compose.base44.yml up -d --build
```

- `web` → Vite dev server en el puerto 3000 (entrada pública de la vista previa), con HMR y el código montado desde el repo.
- `api` → backend Express en el puerto 8000 (`/health`, `/api/*`, Socket.IO).
- Los `node_modules` viven en volúmenes nombrados; la instalación se ejecuta al arrancar cada servicio
  porque el repo no incluye `frontend/package-lock.json`.

## Detalles no obvios

- **El frontend estaba incompleto.** `src/App.tsx` importaba `components/3D/CityScene`, `UI/UIOverlay`,
  `UI/SystemMonitor`, `UI/ControlPanel`, `hooks/useSocket` y `store/AppStore`, ninguno de los cuales existía
  en el repo ni en su historial: Vite fallaba al resolverlos y la página quedaba en blanco. Esos módulos
  se reconstruyeron (ciudad 3D, HUD, monitor, controles, store y socket).
- **`src/components/SecurityDashboard3D.jsx` sigue incompleto** (le faltan `hooks/useWebSocket`,
  `hooks/useSecurityAPI`, `SecurityHUD`, `ThreatIndicator`, `SecurityZone`, `AlertOverlay` y los modelos
  `/models/*.glb`). No se importa desde `App.tsx`, así que no rompe el build; queda pendiente.
- **`@vitejs/plugin-react` estaba fijado a `^6`, que exige Vite 8** mientras el proyecto usa Vite 5: `npm install`
  fallaba con ERESOLVE. Se fijó a `^4.3.4`.
- **El backend tolera módulos ausentes** (`routes/users`, `routes/analytics`, `middleware/errorHandler`,
  `services/*`): registra un aviso y usa rutas de respaldo 503. Arranca sin MongoDB ni Redis.
- **Proxy de Vite**: `/api`, `/health` y `/socket.io` apuntan a `VITE_API_PROXY` (por defecto
  `http://localhost:8000`, en Compose `http://api:8000`). El frontend prueba `/health` antes de abrir el socket
  y, si no responde, funciona en «modo local» con datos simulados y reintenta cada 15 s.
- **Hosts de la vista previa**: `vite.config.js` añade `allowedHosts` con el subdominio del sandbox solo cuando
  `BASE44_PREVIEW_MODE === "1"`; sin esa variable se conserva el comportamiento por defecto.

## Cómo comprobar que funciona

- `curl -s http://localhost:3000/` devuelve el HTML de Vite con `/@vite/client` (código fuente en vivo).
- `curl -s http://localhost:8000/health` devuelve `{"status":"OK",...}`.
- En la UI: la píldora de la cabecera pasa a «Servidor conectado» y el monitor muestra
  `Evento: system_status_update` cuando llegan eventos del backend.
- El canvas 3D mide 300×150 durante los primeros ~300 ms tras la pantalla de carga y luego ocupa la ventana.
