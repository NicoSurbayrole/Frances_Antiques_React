
export const getSingleProduct = (productos, productId) => productos.filter((producto) => Number(producto.id) === Number(productId))
