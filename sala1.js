const sala = {
  nombre: "El despacho",
  intentos: 0,
  abierta: false,

  caja: {
    cerrada: true,
    contenido: "7342"
  },

  abrirCaja() {
    this.caja.cerrada = false;
    return this.caja.contenido;
  }
};

// CLONACIÓN: copiamos solo la caja (sin funciones) con structuredClone
const copiaCaja = structuredClone(sala.caja);

const input = document.getElementById("codigo");
const boton = document.getElementById("abrir");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", () => {
  sala.intentos++;

  if (input.value === copiaCaja.contenido) {
    sala.abrirCaja();
    sala.abierta = true;
    mensaje.textContent = "¡Puerta abierta! Pasando a la sala 2...";
    setTimeout(() => {
      window.location.href = "sala2.html";
    }, 1500);
  } else {
    mensaje.textContent = "Código incorrecto. Intentos: " + sala.intentos;
  }
});