export class Inventario {
    static instancia: Inventario 
    private equipos:{
        nombre: string,
        tipo: string,
        estado: string
    }[] = []
    constructor() {}

    public static obtenerInstancia() {
        if (!Inventario.instancia) {
            Inventario.instancia = new Inventario();
        }
        return Inventario.instancia;
    }

    public agregarEquipo(nombre: string, tipo: string, estado: string) {
        this.equipos.push({nombre, tipo, estado});
    }

    public listarEquipos() {
        return this.equipos;
    }

}