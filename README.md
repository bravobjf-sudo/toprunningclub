# Top Running Club — Creador de Avatar (Masculino y Femenino)

Este paquete contiene un módulo independiente y ligero para integrar el creador de avatares (estilo caricatura sombreada 2.5D inspirada en los bocetos masculino y femenino) dentro de tu web app en GitHub Pages + Supabase.

## Archivos incluidos
- `avatar-creator.html`: Interfaz completa con selector **Masculino / Femenino**, categorías laterales, paleta de colores, vista previa en vivo y descarga en PNG.
- `avatar-styles.css`: Estilos oscuros alineados con la paleta de Top Running Club (`#070b14`, `#0f1626`, `#00a8ff`, `#ff6b00`).
- `avatar-module.js`: Motor ligero sin dependencias externas que exporta `renderPixarStyleSVG(cfg)` y `svgToPngDataUrl(svgString, size)`.

## Cómo probarlo
Sube la carpeta a tu repositorio o ábrela con un servidor local (por ejemplo, Live Server en VS Code) porque `avatar-creator.html` usa `<script type="module">`.

## Cómo integrarlo en tu `index.html`
1. Copia `avatar-module.js` junto a tu `index.html`.
2. Importa `renderPixarStyleSVG` y `svgToPngDataUrl` para reemplazar `buildFullBodySVG` o guardar la imagen PNG comprimida en `runner.photo`.
3. Guarda solo el objeto JSON compacto `cfg` (pocos bytes) en `club_state` de Supabase para no saturar el almacenamiento.
