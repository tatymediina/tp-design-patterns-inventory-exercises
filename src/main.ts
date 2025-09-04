import { EquipoFactory } from "./models/EquipoFactory";
import { Inventario } from "./models/Inventario";
import { AdaptadorInventario, InventarioViejo } from "./models/InventarioViejo";
import { EquipoObservador } from "./models/Soporte";
import { Soporte } from "./models/Soporte";

// ! Ejercicio 1 : Implementar Patron Singleton
const inventario = Inventario.obtenerInstancia();
inventario.agregarEquipo("Notebook", "Portatil", "disponible");
console.log(inventario.listarEquipos());

// ! Ejercicio 2: Implementar Patron Factory
const factory = new EquipoFactory();
const Notebook = factory.crearEquipo("notebook", "Portatil", "16gb", "i5");
console.log(Notebook)

// ! Ejercicio 3 : Implementar Patron Observer
const soporte = new Soporte();
const equipo = new EquipoObservador("Notebook HP", "Portátil", "disponible");

equipo.agregarObservador(soporte);
equipo.cambiarEstado("disponible");

// ! Ejercicio 4 : Implementar Patron Adapter
const inventarioViejo = new InventarioViejo();
const adaptador = new AdaptadorInventario(inventarioViejo);
adaptador.agregarEquipo("Servidor Dell", "Servidor", "disponible");
console.log(adaptador.listarEquipos());
