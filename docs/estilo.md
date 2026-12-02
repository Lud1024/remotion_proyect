# Manual de estilo · Ciencia y Datos

## Identidad
Documental animado sin presentador. La narración es voz en off. Los acontecimientos, objetos, mapas e ilustraciones ocupan la pantalla. Azul petróleo, ámbar, terracota y cian como sistema de color. Las reconstrucciones históricas y cartográficas son estilizadas, los diagramas científicos explicativos, no representaciones arqueológicas ni métricas exactas.

## Apertura y montaje
Nada de una portada estática: la historia arranca en el primer fotograma. Seis planos en el primer bloque: biblioteca, archivo, ciencia, mesa, universo y pérdida. Visuals.tsx define planos secundarios en los 16 bloques; cambios cada 2–5 s aproximadamente, acercamientos, desplazamientos, partículas y cortes breves oscurecidos. No se recorta ni acelera la voz. Las pausas añadidas permiten respirar a la imagen, se reduce la pausa adicional cuando la grabación ya contiene un silencio largo.

## Subtítulos
Captions.tsx: bloques de hasta cuatro palabras (corte adicional por longitud, puntuación y pausas), fondo semitransparente, palabra actual cian, palabras clave doradas al llegar a su marca, escala sutil, márgenes seguros para interfaz móvil. captions.json contiene tiempos relativos al audio fuente y se traduce al tiempo de montaje mediante timeline.ts. No aparecen en las pausas. La estimación actual usa guion y silencios, no marcas fonéticas reconocidas. Para nuevos episodios generar marcas por palabra a partir del audio real y revisar manualmente.

## Sonido
Soundscape.tsx: cama armónica original de 12 s en bucle, acento sonoro original de 1.2 s en momentos seleccionados; volumen bajo con subida durante pausas. MP3 original intacto. No se ha verificado sonoridad integrada de la mezcla renderizada.

## Reutilización
Conservar timeline.ts, Captions.tsx, la organización de planos y el diseño de mezcla. Separar los datos de cada episodio, cambiar escenarios y paletas por temática. No reutilizar personajes de SHALÓM ni audios anteriores. Los planos de detalle y las ilustraciones SVG son deterministas. Revisar audio, subtítulos, encuadres, duración, marcas narrativas y render antes de publicar.

## Validación y límites
qa/audio-timing.json registra silencios medidos con FFmpeg, los cortes y la huella del audio se verifican con qa:timing. La sincronización de las palabras y los sucesos no tiene certificación fonética ni revisión completa en Studio. tools/align-captions.py produce un candidato por reconocimiento local para revisión. No se ha renderizado el video completo en esta sesión.
