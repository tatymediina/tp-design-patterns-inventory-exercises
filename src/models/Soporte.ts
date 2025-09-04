interface Observador {
  actualizar(mensaje: string): void;
}

export class Soporte implements Observador {
  actualizar(mensaje: string): void {
    console.log(`Soporte notificado: ${mensaje}`);
  }
}

export class EquipoObservador {
  private observadores: Observador[] = [];
  private nombre: string;
  private tipo: string;
  private estado: string;

  constructor(nombre: string, tipo: string, estado: string) {
    this.nombre = nombre;
    this.tipo = tipo;
    this.estado = estado;
  }
  detalles(): string {
    return `Tipo: ${this.tipo}, Nombre: ${this.nombre}, Estado: ${this.estado}`
  }

  agregarObservador(observador: Observador): void {
    this.observadores.push(observador);
  }

  cambiarEstado(nuevoEstado: string): void {
    this.estado = nuevoEstado;
    this.notificar(` ${this.nombre} ha cambiado su estado a ${this.estado}.`);
  }

  private notificar(mensaje: string): void {
    this.observadores.forEach(obs => obs.actualizar(mensaje));
  }
}


