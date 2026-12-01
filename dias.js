// Contenido de cada día del calendario.
// IMPORTANTE: cargar solo los días que ya llegaron (o el de mañana a la noche).
// Si un día futuro está acá, Mili podría verlo mirando el código de la página.
//
// Campos posibles (todos opcionales menos el número de día):
//   titulo, carta (texto), fotos: ["media/foto.jpg" o {src, pie}],
//   audio: "media/audio.mp3", audioTitulo, cancion: link de Spotify o YouTube, cancionTitulo,
//   vale: {titulo, detalle}, firma (por defecto "Te amo ❤")

window.DIAS = {
  1: {
    titulo: "Empieza la cuenta regresiva",
    carta: `Mili:

BORRADOR — reemplazar con tus palabras.

Hoy arranca diciembre y se me ocurrió que una sola Navidad no alcanzaba, así que te armé 24 mañanas.

Cada día vas a encontrar un sobre nuevo acá: a veces una carta, a veces fotos nuestras, a veces algo para escuchar, y alguna que otra sorpresa.

Ya llevamos más de un año juntos y todavía me pasa que quiero contarte todo primero a vos.

Que empiece la cuenta regresiva.`,
    // fotos: ["media/dia01-1.jpg"],
    // cancion: "https://open.spotify.com/track/...",
  },
};
