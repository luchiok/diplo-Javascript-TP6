import { Producto } from "./producto"

// Clase que administra el inventario

export class Inventario {

    private productos: Producto[] = []

    // Agregar producto
    agregarProducto(producto: Producto): void {

        this.productos.push(producto)

        console.log(`Producto agregado: ${producto.nombre}`)
    }

    // Actualizar stock
    actualizarCantidad(id: number, nuevaCantidad: number): void {

        const producto = this.productos.find(p => p.id === id)

        if (producto) {

            producto.cantidad = nuevaCantidad

            console.log(
                `Stock actualizado de ${producto.nombre}: ${nuevaCantidad}`
            )

        } else {

            console.log('Producto no encontrado')
        }
    }

    // Mostrar productos en la consolaa
    listarProductos(): void {

        console.log('===== PRODUCTOS DISPONIBLES =====')

        this.productos.forEach(producto => {

            console.log(
                `${producto.nombre} | Precio: $${producto.precio} | Stock: ${producto.cantidad}`
            )
        })
    }
}