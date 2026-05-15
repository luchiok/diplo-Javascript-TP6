// Clase que representa un producto del almacén

export class Producto {

    constructor(
        public id: number,
        public nombre: string,
        public precio: number,
        public cantidad: number
    ) {}
}