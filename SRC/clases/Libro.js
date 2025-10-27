export class Libro {
  constructor(id, titulo, autor) {
    this.id = id;
    this.titulo = titulo;
    this.autor = autor;
    this.disponible = true;
  }

  prestar() {
    if (this.disponible) {
      this.disponible = false;
      return true;
    }
    return false;
  }

  devolver() {
    this.disponible = true;
  }

  estaDisponible() {
    return this.disponible;
  }
}
