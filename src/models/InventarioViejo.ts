export class InventarioViejo {
    private Items : { nombre: string, tipo: string, estado: string }[] = [];

    public agregarItems(nombre: string, tipo: string, estado: string) {
        this.Items.push({nombre, tipo, estado});
    }
    public listarEquipos(): { nombre: string, tipo: string, estado: string }[] {
        return this.Items;
    }

}

export  class AdaptadorInventario {
    private InventarioViejo: InventarioViejo;

    constructor(viejo: InventarioViejo) {
        this.InventarioViejo = viejo;
    }

    public agregarEquipo(nombre: string, tipo: string, estado: string) {
        this.InventarioViejo.agregarItems(nombre, tipo, estado);
    }

    listarEquipos(): { nombre: string, tipo: string, estado: string }[] {
        return this.InventarioViejo.listarEquipos();
    }
}