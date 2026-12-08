import styles from "./productos.module.css"

import { useContext } from "react"
import { ProductosContext } from "../../../context/Productos/ProductosContext.jsx"

import { usePagination } from "../../../hooks/usePagination.js"

import { Paginacion } from "../../Paginacion/PaginacionRender/Paginacion.jsx"
import { ProductosContain } from "../ProductosContainer/ProductosContainer.jsx"
import { ProductosFilter } from "../ProductosFilter/ProductosFilter.jsx"


export const Productos = () => {
    const { productos, loading } = useContext(ProductosContext)
    
    const {
        currentPage,
        totalPages,
        setCurrentPage,
        productsToRender } = usePagination(productos)

    return (
        <section id="productos" className={styles.section__productos}>
            <h2 className={styles.productos__title}>Productos</h2>
            <ProductosFilter productos={productos} />
            <ProductosContain loading={loading} products={productsToRender} />
            <Paginacion totalPages={totalPages} currentPage={currentPage} onPageChange={setCurrentPage} />
        </section>
    )
}