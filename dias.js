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
    carta: `Buen día, mi canim 💗

Hoy es 1 de diciembre y empiezan 24 mañanas pensadas solo para vos: un sobre por día, hasta Nochebuena. Y para arrancar, quise volver al principio de todo.

Sábado 30 de agosto de 2025. Nuestra primera cita fue ir a verte jugar al hockey, eso que sé que amás con toda el alma. Después, tus padres nos dejaron en Portones, y ahí empezó la parte que nunca me voy a olvidar.

Fuimos a un parque que quedaba cerca. Nos quedamos mirando a unos nenes jugar y hablamos de nuestras cosas, sin apuro, como si lo único importante fuera estar ahí. Te dolía la espalda, o las rodillas (siempre te duele algo, y yo todavía no sabía dónde me estaba metiendo 😂, aunque hoy me volvería a meter mil veces). Te ofrecí mis piernas para que te sentaras, aceptaste, y ahí, en ese parque, nos dimos nuestro primer beso.

Después nos fuimos de la mano al Mac de Portones y pedimos papas a lo bobo, como dos gorditos felices, y al final ni las pudimos terminar. Pero no importaba: yo solo quería que esa tarde no se terminara.

Es una noche que amo con toda mi alma. Gracias por regalarme esa primera tarde, mi canim, mi tiquita, mi Mili.

Desde ese día ya van más de 230.000 mensajes entre los dos, y todavía siento que me quedo corto para decirte todo lo que me hacés sentir.

Que empiece la cuenta regresiva. Te amo.`,
    fotos: [
      { src: "media/dia01-3.jpg", pie: "Septiembre 2025" },
      { src: "media/dia01-1.jpg", pie: "24 de septiembre" },
      { src: "media/dia01-2.jpg", pie: "24 de septiembre" },
    ],
  },
};
