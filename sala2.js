const objetos = [
  { id: 1, nombre: "Libro", valor: 3, color: "rojo" },
  { id: 2, nombre: "Reloj", valor: 5, color: "azul" },
  { id: 3, nombre: "Llave", valor: 2, color: "verde" },
  { id: 4, nombre: "Lámpara", valor: 4, color: "rojo" }
];

const pistas = new Map();
const colores = new Set();

const contenedor = document.getElementById("objetos");
const lista = document.getElementById("listaPistas");
const coloresP = document.getElementById("colores");
const mensaje = document.getElementById("mensaje");

const ordenados = [...objetos].sort((a, b) => a.nombre.localeCompare(b.nombre));

ordenados.forEach(({ id, nombre }) => {
  const btn = document.createElement("button");
  btn.textContent = nombre;
  btn.addEventListener("click", () => inspeccionar(id));
  contenedor.appendChild(btn);
});

function inspeccionar(id) {
  const objeto = objetos.find(o => o.id === id);
  const { nombre, valor, color } = objeto;
  pistas.set(nombre, valor);
  colores.add(color);
  mostrarPistas();
}

function mostrarPistas() {
  const entradas = Array.from(pistas.entries());
  lista.innerHTML = entradas
    .map(([nombre, valor]) => `<li>${nombre}: ${valor}</li>`)
    .join("");
  coloresP.textContent = `Colores distintos: ${Array.from(colores).join(", ")}`;
}

const codigoCorrecto = objetos
  .filter(o => o.valor > 2)
  .reduce((suma, o) => suma + o.valor, 0);

document.getElementById("btnAbrir").addEventListener("click", () => {
  try {
    const texto = document.getElementById("codigo").value.trim();
    const intento = Number(texto);
    if (texto === "" || isNaN(intento)) {
      throw new Error("Escribe un número válido");
    }
    if (intento === codigoCorrecto) {
      window.location.href = "sala3.html";
    } else {
      mensaje.textContent = "Código incorrecto";
    }
  } catch (error) {
    mensaje.textContent = error.message;
  }
});