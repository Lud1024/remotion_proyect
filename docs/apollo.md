# Episodio 003 — La computadora que permitió continuar el alunizaje
Formato: 1080×1920, 30 fps, documental animado sin presentador. Estética espacial de 1969: metal, lámina dorada, polvo lunar, CRT verde y alarmas ámbar. Reconstrucción vectorial ilustrativa, no grabación histórica ni réplica exacta del DSKY.

La apertura presenta descenso, pantalla y alarma, y no enseña la solución. La navegación, radar, sobrecarga y recuperación se introducen en el orden del guion. Los diagramas de flujo ilustran principios, no telemetría real. El aterrizaje se reserva para el desenlace.

## Estado
Borrador sin audio. Los tiempos se calculan a partir de una velocidad de lectura estimada, NO de reconocimiento ni del MP3. El modo borrador se identifica en pantalla y no reproduce audios de otros episodios. Cuando se reciba la narración, colocarla en public/audio/apollo/narration.mp3, alinear todas las palabras y frases contra ella, verificar y actualizar timing.json (status aligned, audioSha256, duración real, cues y words). Solo después activar withAudio. No publicar el borrador.

Guion exacto en docs/apollo-guion.txt. npm run qa:apollo verifica integridad y orden del montaje; --require-audio exige alineación y huella de la narración. npm run dev y composición Apollo11. Se conservan ambos episodios anteriores.

## Referencias históricas
- NASA, Lunar Surface Journal, The First Lunar Landing: https://www.nasa.gov/wp-content/uploads/static/history/alsj/a11/a11.landing.html
- NASA, Mission Summary: https://history.nasa.gov/wp-content/uploads/static/history/alsj/a11/a11.summary.html
- NASA, Program Alarms (Fred Martin / Peter Adler): https://history.nasa.gov/wp-content/uploads/static/history/alsj/a11/a11.1201-fm.html y https://www.nasa.gov/wp-content/uploads/static/history/alsj/a11/a11.1201-pa.html
- MIT News, Landing Apollo via Cambridge: https://news.mit.edu/2009/apollo-eyles-0717
- Don Eyles, Tales from the Lunar Module Guidance Computer: https://www.klabs.org/history/apollo_11_alarms/eyles_2004/eyles_2004.htm
