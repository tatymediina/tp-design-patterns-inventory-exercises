interface Equipo {
    detalles(): string
}

class Notebook implements Equipo {
    tipo:string;
    nombre:string;
    ram: string;
    procesador: String;

     constructor(tipo:string, nombre:string, ram: string, procesador: String){
        this.nombre = nombre;
        this.tipo = tipo;
        this.ram = ram;
        this.procesador = procesador;
    }
    detalles(){
        return `Tipo: ${this.tipo}, Nombre: ${this.nombre}, Ram: ${this.ram}, Procesador: ${this.procesador}`
    }

}
class Desktop implements Equipo {
    tipo:string;
    nombre:string;
    ram: string;
    procesador: String;

     constructor(tipo:string, nombre:string, ram: string, procesador: String){
        this.nombre = nombre;
        this.tipo = tipo;
        this.ram = ram;
        this.procesador = procesador;
    }
    detalles(){
        return `Tipo: ${this.tipo}, Nombre: ${this.nombre}, Ram: ${this.ram}, Procesador: ${this.procesador}`
    }

}
class Servidor implements Equipo {
    tipo:string;
    nombre:string;
    ram: string;
    procesador: String;

     constructor(tipo:string, nombre:string, ram: string, procesador: String){
        this.nombre = nombre;
        this.tipo = tipo;
        this.ram = ram;
        this.procesador = procesador;
    }
    detalles(){
        return `Tipo: ${this.tipo}, Nombre: ${this.nombre}, Ram: ${this.ram}, Procesador: ${this.procesador}`
    }
}

export class EquipoFactory {
    public crearEquipo(tipo:string, nombre:string, ram: string, procesador: String){
        switch(tipo){
            case "notebook":
                return new Notebook(tipo, nombre, ram, procesador);
            case "desktop":
                return new Desktop(tipo, nombre, ram, procesador);
            case "servidor":
                return new Servidor(tipo, nombre, ram, procesador);
        }
    }
}