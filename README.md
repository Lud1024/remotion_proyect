# Ciencia y Datos · 001 — La Biblioteca de Alejandría

Documental vertical animado, narración fuera de cámara y sin robot. Segunda dirección artística: apertura en seis planos, montaje de detalle, archivo, cartografía esquemática, diagramas, fuego y pérdida del conocimiento.

## Vista previa
```sh
npm ci
npm run check
npm run qa:timing
npm run dev
```
Composición Alejandria, 1080 × 1920, 30 fps. Audio y subtítulos dinámicos activados por defecto; ambas props permiten desactivarlos. Exportar con `npm run render`.

## Estado de sincronización
El MP3 original tiene 197.799125 s. Los 15 cortes interiores se comprobaron contra silencios medidos a -35 dB; se añaden 10.4 s de pausa y 2 s de cierre. El montaje conserva el audio sin recodificar. Los subtítulos muestran las 488 palabras del guion y 49 énfasis; sus tiempos se estimaron a partir del guion y los silencios del MP3, no de reconocimiento fonético. Los microplanos también son dirección editorial estimada. No publicar sin revisar la reproducción audiovisual y la correspondencia de cada palabra y cambio de escena.

Para refinar con reconocimiento local: instalar `faster-whisper` y ejecutar `python tools/align-captions.py` (requiere descargar el modelo small). Genera un candidato de revisión en qa/ sin sobrescribir la línea temporal. No se ha realizado render completo en esta sesión.

Ver [manual de estilo](docs/estilo.md).

## Episodio 002 — La medusa que desafía al envejecimiento

La rama `ciencia-y-datos-episodio-002` conserva Alejandria y añade la composición Medusa. El MP3 original del episodio 002 se adjuntó en ChatGPT pero todavía no está publicado en GitHub: extraer el ZIP de audio facilitado en el chat en la raíz del clon, o colocar el archivo original en `public/audio/medusa/narration.mp3`. Luego ejecutar `npm ci`, `npm run qa:medusa` y `npm run dev`; seleccionar Medusa. Exportar con `npm run render:medusa`. Para una vista visual sin MP3, desactivar `withAudio` en Studio. Las marcas de subtítulos y de acontecimientos son estimadas, no alineación fonética verificada. Consultar `docs/medusa.md`.
