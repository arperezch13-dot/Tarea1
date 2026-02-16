// Desafío 1: El Sistema de "Carrito del CarrerCei"

// Objetivo: Aplicar variables (const/let), funciones con parámetros, objetos y manipulación de arrays.

// 📝 Enunciado

// Crea un array de objetos llamado inventario. Cada objeto debe representar un producto con: nombre, precio y stock. (Añade al menos 3 productos).Crea una función llamada agregarCarrito que reciba dos parámetros: el nombre del producto y la cantidad deseada.Dentro de la función:
// Busca el producto en el inventario.
// Si el producto existe y hay stock suficiente, imprime en consola el total a pagar (precio * cantidad).
// Si no hay stock, imprime un mensaje de advertencia.
// Extra: Usa un Template Literal para mostrar el mensaje final: "Has comprado [X] unidades de [Producto] por un total de $[Total]".

// Debes subirlo a un proyecto en tu Github (aprovechen para usar ramas)


const inventario = [ {

    nombre: "Zapatos",
    precio: 50,
    stock: 10

}, {

    nombre: "Camisa",
    precio: 30,
    stock: 5

}, {

    nombre: "Pantalones",
    precio: 40,
    stock: 8

}]

const agregarCarrito = (nombreProducto, cantidad) => {
    const producto = inventario.find(item => item.nombre === nombreProducto)

    if (producto.stock >= cantidad) {
        const total = producto.precio * cantidad
        console.log(`Has comprado ${cantidad} unidades de ${producto.nombre} por un total de $${total}`)
    } else {
        console.log("No hay stock.")
    }
}

agregarCarrito("Zapatos", 10)