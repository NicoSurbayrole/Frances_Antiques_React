export const getProducts = async () => {
    try {
        const res = await fetch("/productos.json");

        if (!res.ok) {
            throw new Error("Error al obtener los productos");
        }

        const productos = await res.json();

        return productos;

    } catch (error) {
        console.error(error);
        return [];
    }
}