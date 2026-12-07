import { useState, useEffect } from "react"
import { getProducts } from "../utils/productos/getProducts.js"

export const useProductos = () => {
    const [loading, setLoading] = useState(true)
    const [productos, setProductos] = useState([])

    useEffect(() => {
        async function cargarProductos() {
            try {
                const productos = await getProducts()

                await new Promise(resolve => setTimeout(resolve, 2000))

                setProductos(productos)
            } finally {
                setLoading(false)
            }
        }

        cargarProductos()
    }, [])

    return { productos, loading }
}