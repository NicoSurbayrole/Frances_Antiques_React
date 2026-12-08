import { ProductosContext } from "./ProductosContext.jsx"
import { useProductos } from "../../hooks/useProductos.js"

export const ProductosProvider = ({ children }) => {
    const { productos, loading } = useProductos()

    return (
        <ProductosContext.Provider value={{ productos, loading }}>
            {children}
        </ProductosContext.Provider>
    )
}