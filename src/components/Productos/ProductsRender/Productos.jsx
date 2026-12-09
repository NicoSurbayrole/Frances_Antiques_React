import styles from "./productos.module.css"

import { useContext } from "react"
import { useSearchParams } from "react-router"

import { usePagination } from "../../../hooks/usePagination.js"
import { ProductosContext } from "../../../context/Productos/ProductosContext.jsx"
import { Paginacion } from "../../Paginacion/PaginacionRender/Paginacion.jsx"
import { ProductosContain } from "../ProductosContainer/ProductosContainer.jsx"
import { ProductosFilter } from "../ProductosFilter/ProductosFilter.jsx"
import { useEffect } from "react"


export const Productos = () => {
    const { productos, loading } = useContext(ProductosContext)
    const [searchParams] = useSearchParams()

    const categoria = searchParams.get("categoria")
    const productosFiltrados = categoria ? productos.filter(producto => producto.categoria === categoria) : productos

    const {
        currentPage,
        totalPages,
        setCurrentPage,
        productsToRender } = usePagination(productosFiltrados)

    useEffect(() => {
        setCurrentPage(1)
    }, [categoria, setCurrentPage])

    return (
        <section id="productos" className={styles.section__productos}>
            <h2 className={styles.productos__title}>Productos</h2>
            <div className={styles.productos__content}>
                <ProductosFilter productos={productos} />
                <ProductosContain loading={loading} products={productsToRender} />
            </div>
            <Paginacion totalPages={totalPages} currentPage={currentPage} onPageChange={setCurrentPage} />
        </section>
    )
}