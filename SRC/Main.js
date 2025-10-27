import { Biblioteca } from "./clases/Biblioteca.js";
import { Socio } from "./clases/Socio.js";
import { Libro } from "./clases/Libro.js";

console.log("Sistema de Gestión de Biblioteca");

const biblioteca = new Biblioteca("Biblioteca Central", "Av. Falsa 123");

const socio1 = new Socio(1, "Ana Pérez");
const libro1 = new Libro(1, "Cien años de soledad", "García Márquez");
const libro2 = new Libro(2, "El Principito", "Antoine de Saint-Exupéry");

biblioteca.agregarSocio(socio1);
biblioteca.agregarLibro(libro1);
biblioteca.agregarLibro(libro2);

const prestamo = socio1.realizarPrestamo(libro1);
if (prestamo) {
  biblioteca.registrarPrestamo(prestamo);
  console.log(`Préstamo registrado: "${libro1.titulo}" a ${socio1.nombre}`);
}

socio1.realizarPrestamo(libro1);

socio1.devolverLibro(libro1);

const mensajeDisponibilidad = libro1.estaDisponible()
  ? "Sí, está disponible para préstamo." : "No, se encuentra prestado actualmente.";

console.log(`Verificando disponibilidad de "${libro1.titulo}": ${mensajeDisponibilidad}`);