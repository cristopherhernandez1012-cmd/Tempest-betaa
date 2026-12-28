# TEMPEST 29.0 Beta - Electron + Bun

Interfaz moderna estilo premium (dark glassmorphism) para TEMPEST, construida con Electron + Bun, superando la UI de CeitoTweaks.

## Instalacion

```bash
cd Tempest-betaa
bun install
```

## Ejecutar en desarrollo

```bash
bun run dev
```

## Estructura

- `src/main` - proceso principal Electron
- `src/preload` - bridge seguro
- `src/renderer` - UI (HTML/Tailwind)

## Notas

- Para usar Tailwind localmente en produccion, reemplaza el CDN por build local.
- Los modulos de optimizacion se conectaran via IPC con el backend Go existente.