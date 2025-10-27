import { Socio } from "./Socio.js";
import { Libro } from "./Libro.js";
import { ConexionBD } from "./ConexionBD.js";

export class Biblioteca {
  constructor(nombre, direccion) {
    this.nombre = nombre;
    this.direccion = direccion;
    this.socios = [];
    this.libros = [];
    this.prestamos = [];
    this.db = ConexionBD.obtenerInstancia();
  }

  agregarSocio(socio) {
    this.socios.push(socio);
    this.db.ejecutarConsulta(`INSERT INTO Socios (nombre) VALUES ('${socio.nombre}')`);
  }

  agregarLibro(libro) {
    this.libros.push(libro);
    this.db.ejecutarConsulta(`INSERT INTO Libros (titulo) VALUES ('${libro.titulo}')`);
  }

  registrarPrestamo(prestamo) {
    this.prestamos.push(prestamo);
    this.db.ejecutarConsulta(`INSERT INTO Prestamos (socio_id, libro_id) VALUES ('${prestamo.socio.id}', '${prestamo.libro.id}')`);
  }

  buscarLibro(titulo) {
    return this.libros.find(libro => libro.titulo === titulo);
  }

  buscarSocio(id) {
    return this.socios.find(socio => socio.id === id);
  }
}