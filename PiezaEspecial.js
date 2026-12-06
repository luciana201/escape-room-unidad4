import { Pieza } from "./Pieza.js";

// HERENCIA: PiezaEspecial hereda de Pieza
export class PiezaEspecial extends Pieza {
  #secreto; // propiedad privada

  constructor(nombre, valor, secreto) {
    super(nombre, valor);
    this.#secreto = secreto;
  }

  // método privado
  #descifrar() {
    return this.#secreto.split("").reverse().join("");
  }

  revelar() {
    return this.#descifrar();
  }
}