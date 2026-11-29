// MAP: objeto -> pista
const pistas = new Map([
  ["libro", "3"],
  ["reloj", "9"],
  ["cuadro", "1"]
]);

// SET: objetos ya revisados (no admite repetidos)
const encontradas = new Set();

const mensaje = document.getElementById("mensaje");
const lista = document.getElementById("lista");
const input = document.getElementById("codigo");
const botonAbrir = document.getElementById("abrir");

// Array.from convierte los botones (NodeList) en un Array
const botonesObjeto = Array.from(document.querySelectorAll(".objeto"));

botonesObjeto.forEach((boton) => {
  boton.addEventListener("click", () => {
    const objeto = boton.dataset.objeto;
    encontradas.add(objeto);
    mensaje.textContent = `Has revisado el ${objeto}.`;
    mostrarPistas();
  });
});

function mostrarPistas() {
  // DESESTRUCTURACIÓN de cada entrada [clave, valor] del Map
  // MÉTODOS DE ARRAY: filter + map
  const textos = Array.from(pistas.entries())
    .filter(([objeto]) => encontradas.has(objeto))
    .map(([objeto, valor]) => `${objeto}: ${valor}`);

  lista.innerHTML = textos.map((t) => `<li>${t}</li>`).join("");
}

botonAbrir.addEventListener("click", () => {
  // SPREAD: convertimos las claves del Map en array
  const todosLosObjetos = [...pistas.keys()];

  // MÉTODO DE ARRAY: every
  const todasEncontradas = todosLosObjetos.every((o) => encontradas.has(o));

  if (!todasEncontradas) {
    mensaje.textContent = "Aún te faltan pistas por encontrar.";
    return;
  }

  // Array.from para obtener los valores y formar el código
  const codigoCorrecto = Array.from(pistas.values()).join("");

  if (input.value === codigoCorrecto) {
    mensaje.textContent = "¡Puerta abierta! Pasando a la sala 3...";
    setTimeout(() => {
      window.location.href = "sala3.html";
    }, 1500);
  } else {
    mensaje.textContent = "Código incorrecto.";
  }
});