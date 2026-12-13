import { Objeto, Cofre } from "./clases.js";

const llave = new Objeto("Llave dorada", "x");
const cofre = new Cofre("final", "ESCAPE", "¡Has escapado! 🎉");

const info = document.getElementById("info");
const mensaje = document.getElementById("mensaje");

function actualizarInfo() {
  info.textContent = `${llave.describir()} | ${cofre.describir()} | Objetos creados: ${Objeto.contar()}`;
}
actualizarInfo();

document.getElementById("btnAbrir").addEventListener("click", () => {
  const intento = document.getElementById("palabra").value.trim().toUpperCase();
  const premio = cofre.abrir(intento);
  mensaje.textContent = premio ?? "Palabra incorrecta";
  actualizarInfo();
});