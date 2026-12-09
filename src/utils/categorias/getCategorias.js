export const getCategories = (productos) => {
    return [...new Set(productos.map(producto => producto.categoria))]
}