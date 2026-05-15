import { Producto } from './producto'
import { Inventario } from './inventario'

// Librería externa
import { format } from 'date-fns'

// Fecha actual
const fechaActual = format(new Date(), 'dd/MM/yyyy')

console.log('Sistema de Inventario')
console.log('Fecha:', fechaActual)


// Crear inventario
const inventario = new Inventario()


// Crear productos
const producto1 = new Producto(1, 'Yerba', 2500, 10)

const producto2 = new Producto(2, 'Azucar', 1800, 20)

const producto3 = new Producto(3, 'Leche', 1500, 15)


// Agregar productos
inventario.agregarProducto(producto1)

inventario.agregarProducto(producto2)

inventario.agregarProducto(producto3)


// Actualizar stock
inventario.actualizarCantidad(2, 30)


// Mostrar inventario
inventario.listarProductos()