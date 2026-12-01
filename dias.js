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
    titulo: "Nuestra primera cita",
    carta: `Buen día, canim 💗

Hoy es 1 de diciembre y esto es lo que estuve armando a escondidas: un sobre por mañana hasta Nochebuena. Y para arrancar, lo mejor es empezar por el principio.

Sábado 30 de agosto de 2025. Nuestra primera cita fue ir a verte jugar al hockey, que sé que lo amás. Después, tus padres nos dejaron en Portones.

Fuimos a un parque que quedaba cerca. Nos quedamos mirando a unos nenes jugar y hablamos de nuestras cosas. Te dolía la espalda, o las rodillas (siempre te duele algo, y yo todavía no sabía dónde me estaba metiendo 😂). Te ofrecí mis piernas para que te sentaras, aceptaste, y ahí, en ese parque, nos dimos nuestro primer beso.

Después nos fuimos de la mano al Mac de Portones y pedimos papas a lo bobo, como dos gorditos, y al final ni las pudimos terminar.

Es una noche que amo con toda mi alma, y me encantó pasar esa primera tarde así, con mi canim, mi tiquita, mi Mili.

Desde entonces ya van más de 230.000 mensajes entre los dos, y todavía me quedo corto contándote cosas.

Que empiece la cuenta regresiva.`,
    fotos: [
      { src: "media/dia01-3.jpg", pie: "Septiembre 2025" },
      { src: "media/dia01-1.jpg", pie: "24 de septiembre" },
      { src: "media/dia01-2.jpg", pie: "24 de septiembre" },
    ],
  },
};
