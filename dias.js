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
    carta: `Buen día, canim 💗

Hoy es 1 de diciembre y esto es lo que estuve armando a escondidas: un sobre por mañana hasta Nochebuena.

Hice cuentas. Nos conocimos el 8 de agosto, salimos por primera vez el sábado 30 y desde el 23 de octubre soy oficialmente tu novio. En todo este tiempo ya van más de 230.000 mensajes entre los dos, y todavía me quedo corto contándote cosas.

Cada día va a haber algo distinto: una carta, fotos nuestras, algo para escuchar, alguna sorpresa. Hoy arranco con unas fotos de cuando todo recién empezaba.

Que empiece la cuenta regresiva.`,
    fotos: [
      { src: "media/dia01-3.jpg", pie: "Septiembre 2025" },
      { src: "media/dia01-1.jpg", pie: "24 de septiembre" },
      { src: "media/dia01-2.jpg", pie: "24 de septiembre" },
    ],
  },
};
