# Episodio 002 — Medusa / revisión de producción

## Dirección artística
Documental vertical 1080×1920 a 30 fps, sin anfitrión. Estética submarina en petróleo, turquesa, coral y violeta. Planos de profundidad, macro, detalle interno y tentáculos, campana con pulsación, capas translúcidas, partículas y movimiento orgánico. Animaciones vectoriales ilustrativas, no imágenes microscópicas ni recuentos anatómicos exactos.

## Revelación progresiva
La apertura no muestra diagramas ni el mecanismo de reversión. La cámara presenta el organismo, insinúa su peculiaridad y reserva el nombre, el tamaño y la anatomía para las frases correspondientes. Larva, adhesión, pólipo, gemación y madurez aparecen por separado. El esquema normal se resume a los 81.55 s del MP3; el cambio se muestra mediante contracción, quiste y regeneración. La primera flecha de reversión se reserva hasta 118.96 s del MP3. Se incluyen microescenas de músculo, tejido nervioso, protección, comparación genética, cromosomas y silueta humana. Los diagramas son esquemáticos.

## Reloj audiovisual
81 marcas de dirección asociadas a frases. Direction.ts traduce fotogramas de composición a milisegundos del audio fuente, incluidos los cortes y pausas existentes. Los subtítulos y los planos usan el mismo reloj; durante las pausas no se adelantan las palabras y el movimiento ambiental permanece activo. Los cambios de rótulo no reinician una transformación continua.

640 palabras con marcas obtenidas mediante alineación acústica local del guion (referencia eSpeak español, MFCC/DTW a 20 ms contra el MP3 original, ajuste con silencios medidos). No es ASR ni verificación manual; las marcas son aproximadas. Palabras futuras ocultas, énfasis y resalte dinámicos. No afirmar que la sincronía es exacta hasta revisar la reproducción.

## Audio conservado
29 segmentos originales, 9054 fotogramas (301.8 s), 296.672625 s de MP3 original, pausas y mezcla sin cambios. Narración y ocean.wav presentes en main. SHA Git de la narración: a90b9015910c07a7061aa09217c6ab775f027804. El episodio 001 no se modifica.

## Archivos
- Cinematic.tsx: planos narrativos nuevos.
- Ocean.tsx: ciclo, anatomía y transformación.
- direction.json / Direction.ts: montaje visual con marcas del audio.
- Captions.tsx / captions.json: subtítulos.
- story.json / timeline.ts: audio y duración conservados.
- tools/check-medusa.mjs: integridad, continuidad y orden de revelaciones.

## Verificación
Ejecutar npm run check, npm run qa:medusa y npm run dev. Revisar los primeros 30 s y la transformación alrededor de 100–120 s de fuente, además de la alineación de subtítulos del resto. La compilación y reproducción integral de esta revisión no se han comprobado en esta sesión.
