// 1. Crear el array inicial
let productos = ["Mouse", "Teclado", "Monitor", "Audifonos"];

// 2. Mostrar inventario
function mostrarInventario() {
    console.log("--- Inventario Actual ---");
    productos.forEach((producto, indice) => {
        console.log(`${indice + 1}. ${producto}`);
    });
}

// 3. Agregar producto (Incluye PUNTO EXTRA 1: Evitar duplicados)
function agregarProducto(nuevoProducto) {
    if (productos.indexOf(nuevoProducto) !== -1) {
        console.log(`"Ese producto ya existe X"`);
    } else {
        productos.push(nuevoProducto);
        console.log(`Producto agregado: ${nuevoProducto}`);
        mostrarInventario();
    }
}

// 4. Eliminar último producto
function eliminarUltimoProducto() {
    let eliminado = productos.pop();
    console.log(`Producto eliminado: ${eliminado}`);
    mostrarInventario();
}

// 5. Reemplazar producto
function reemplazarProducto(indice, nuevoProducto) {
    if (indice >= 0 && indice < productos.length) {
        productos.splice(indice, 1, nuevoProducto);
        mostrarInventario();
    } else {
        console.log("Índice no válido");
    }
}

// 6. Buscar producto
function buscarProducto(nombreProducto) {
    let indice = productos.indexOf(nombreProducto);
    if (indice !== -1) {
        console.log(`Producto "${nombreProducto}" encontrado en el índice ${indice}`);
    } else {
        console.log("El producto no existe en el inventario.");
    }
}

// 7. Ordenar inventario
function ordenarProductos() {
    productos.sort();
    console.log("Inventario ordenado alfabéticamente:");
    mostrarInventario();
}

// 8. Mostrar cantidad
function mostrarCantidad() {
    console.log(`Cantidad total: ${productos.length} productos`);
}
