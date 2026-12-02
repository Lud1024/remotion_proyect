# Manual de estilo · Ciencia y Datos

## Identidad
Documental ilustrado sin anfitrión. La acción explica la narración: puerto, barcos, intercambio de papiros, investigación de Eratóstenes, incendio, deterioro y reflexión. Las reconstrucciones son esquemáticas, no reproducciones arqueológicas. Azul petróleo, ámbar, terracota, cian discreto; contraste alto, tipografía clara, texturas vectoriales, profundidad por capas y movimiento de cámara continuo. No reutilizar estética bíblica ni personajes de SHALÓM.

## Movimiento
Funciones deterministas del fotograma, sin temporizadores. Desplazamiento y zoom suaves, agua y barcos en movimiento, partículas, cambios de iluminación, acciones explicativas, fundidos de 18 fotogramas. Las personas son extras históricos, nunca narradores. Los esquemas científicos son conceptuales, no mediciones a escala.

## Montaje
story.json contiene los 16 bloques: inicio y fin en el audio original, pausa añadida, título, texto de referencia y escena. timeline.ts convierte segundos a fotogramas y conserva velocidad y orden. Los cortes se situaron en ventanas de baja energía detectadas con ffmpeg; no son una alineación semántica o fonética verificada. El total incorpora un cierre de dos segundos. Ajustar la correspondencia entre texto y voz antes de exportar.

## Próximos capítulos
Conservar el patrón de timeline y los componentes gráficos generales; crear ilustraciones específicas por tema. Sustituir story.json, paleta y escenas. Mantener el formato vertical, los márgenes y la narración en off. No copiar audios de episodios anteriores. Validar con transcripción por palabra y revisión visual; producir música y efectos independientes, con mezcla que priorice la voz.

## Estado de esta versión
Código de composición y escenas ilustradas publicado. MP3 original incorporado y narración activada por defecto, subtítulos aproximados desactivados, música y efectos todavía no incorporados, compilación y render pendientes de comprobación.
