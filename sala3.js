import { Pieza } from "./Pieza.js";
import { PiezaEspecial } from "./PiezaEspecial.js";

const llave = new Pieza("Llave dorada", 10);
const mapa = new Pieza("Mapa viejo", 5);
const cofre = new PiezaEspecial("Cofre final", 50, "ERBIL");

const info = document.getElementById("info");
const mensaje = document.getElementById("mensaje");

info.textContent = `Piezas creadas: ${Pieza.contarPiezas()} | Valor del cofre: ${cofre.valor}`;

document.getElementById("btnAbrir").addEventListener("click", () => {
  const intento = document.getElementById("palabra").value.trim().toUpperCase();
  if (intento === cofre.revelar()) {
    mensaje.textContent = "¡Has escapado de las tres salas!";
  } else {
    mensaje.textContent = "Palabra incorrecta";
  }
});