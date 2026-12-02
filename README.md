# Ciencia y Datos · Episodio 001
Documental animado vertical sobre la Biblioteca de Alejandría. Voz en off; no hay robot ni presentador. Ilustración SVG procedimental y montaje determinista en Remotion.

## Vista previa
```sh
npm install
npm run dev
npm run qa:timing
```
La composición Alejandria tiene 1080 × 1920, 30 fps. La vista previa predeterminada no requiere audio. Copia el MP3 original a public/audio/alejandria/narration.mp3, activa withAudio en Studio. Los subtítulos son provisionales (reparto por bloque, no alineación por palabra); permanecen desactivados por defecto. No publicar como final sin comprobar la correspondencia de cada escena con la voz y validar los subtítulos.

Para exportar con narración: `npx remotion render src/index.ts Alejandria out/alejandria.mp4 --props='{"withAudio":true,"captions":false}'` (ajusta comillas al shell). No se ha ejecutado el render completo en esta sesión.

Ver docs/estilo.md.
