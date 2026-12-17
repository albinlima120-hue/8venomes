# RADIO 09 — Una frecuencia llamada tú

Regalo web interactivo para celebrar nueve meses.

## Cómo abrirlo
1. Extrae todo el ZIP en una carpeta.
2. Abre `index.html` en Chrome, Edge o Firefox.
3. Pulsa **Encender la señal**. Ese primer toque activa la música porque los navegadores bloquean el audio automático antes de una interacción.

## Estructura
- `index.html`: contenido y secciones de la experiencia.
- `styles.css`: diseño nocturno, ilustraciones CSS y animaciones.
- `script.js`: frecuencias, mensajes, reproductor y llamada interactiva.
- `assets/musica/`: las cinco canciones MP3 integradas.

## Publicar en GitHub Pages
Sube el contenido de esta carpeta al directorio raíz de tu repositorio, manteniendo `index.html`, `styles.css`, `script.js` y la carpeta `assets` al mismo nivel. La estructura debe quedar así:

```text
RADIO-09/
├── index.html
├── styles.css
├── script.js
└── assets/
    └── musica/
        ├── 01_cant_help_falling_in_love.mp3
        ├── 02_amor_de_cine.mp3
        ├── 03_mujer_de_rizos.mp3
        ├── 04_morfina.mp3
        └── 05_always_love.mp3
```

En GitHub: Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.

## Música
Las cinco canciones que se compartieron para el regalo anterior están incluidas. La radio empieza con la primera canción después de pulsar **Encender la señal**. Cada frecuencia selecciona una canción asociada; el reproductor también permite pausar, cambiar de pista, buscar en la canción y ajustar el volumen.
