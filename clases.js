export class Objeto {
  #secreto;                    // propiedad privada
  static totalCreados = 0;     // propiedad estática

  constructor(nombre, secreto) {
    this.nombre = nombre;
    this.#secreto = secreto;
    Objeto.totalCreados++;
  }

  revelar(intento) {           // único modo de comprobar el secreto
    return intento === this.#secreto;
  }

  describir() {
    return `Objeto: ${this.nombre}`;
  }

  static contar() {            // método estático
    return Objeto.totalCreados;
  }
}

export class Cofre extends Objeto {   // herencia
  #abierto = false;

  constructor(nombre, secreto, contenido) {
    super(nombre, secreto);
    this.contenido = contenido;
  }

  abrir(intento) {
    if (this.revelar(intento)) {
      this.#abierto = true;
      return this.contenido;
    }
    return null;
  }

  describir() {                // sobrescribe el método del padre
    return `Cofre ${this.nombre} (${this.#abierto ? "abierto" : "cerrado"})`;
  }
}