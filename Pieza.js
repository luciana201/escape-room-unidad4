export class Pieza {
  #valor; // propiedad privada
  static total = 0; // propiedad estática

  constructor(nombre, valor) {
    this.nombre = nombre;
    this.#valor = valor;
    Pieza.total++;
  }

  get valor() {
    return this.#valor;
  }

  // método estático
  static contarPiezas() {
    return Pieza.total;
  }
}