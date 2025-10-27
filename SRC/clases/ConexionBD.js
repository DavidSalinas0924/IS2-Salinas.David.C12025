export class ConexionBD {
  static instancia;

  constructor() {
    if (ConexionBD.instancia) {
      return ConexionB.instancia;
    }
    this.conectado = true;
    this.timestamp = new Date();
    console.log(`(Singleton) Conexión a la BD creada a las ${this.timestamp.toLocaleTimeString()}`);
    ConexionBD.instancia = this;
  }

  static obtenerInstancia() {
    if (!ConexionBD.instancia) {
      ConexionBD.instancia = new ConexionBD();
    }
    return ConexionBD.instancia;
  }

  ejecutarConsulta(consulta) {
    console.log(`(Singleton) Ejecutando consulta: "${consulta}"`);
  }
}