import { Prestamo } from "./Prestamo.js";

export class Socio {
  constructor(id, nombre) {
    this.id = id;
    this.nombre = nombre;
    this.prestamos = [];
  }

  realizarPrestamo(libro) {
    if (libro.prestar()) {
      const nuevoPrestamo = new Prestamo(
        this.prestamos.length + 1,
        this,
        libro,
        new Date(),
        null
      );
      this.prestamos.push(nuevoPrestamo);
      return nuevoPrestamo;
    } else {
      console.log(`El libro "${libro.titulo}" no está disponible.`);
      return null;
    }
  }

  devolverLibro(libro) {
    const prestamo = this.prestamos.find(p => p.libro === libro && !p.devuelto);
    if (prestamo) {
      prestamo.marcarDevuelto();
      console.log(`El libro "${libro.titulo}" fue devuelto por ${this.nombre}.`);
    }
  }
}
