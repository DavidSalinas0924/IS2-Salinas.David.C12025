export class Prestamo {
  constructor(id, socio, libro, fechaInicio, fechaFin) {
    this.id = id;
    this.socio = socio;
    this.libro = libro;
    this.fechaInicio = fechaInicio;
    this.fechaFin = fechaFin;
    this.devuelto = false;
  }

  marcarDevuelto() {
    this.devuelto = true;
    this.libro.devolver();
  }

  estaVigente() {
    return !this.devuelto;
  }
}
