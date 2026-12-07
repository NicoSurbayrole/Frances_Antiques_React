import { useProductos } from "./useProductos";
import { useState } from "react";

export const usePagination = () => {
    const { productos, loading } = useProductos()
    const [currentPage, setCurrentPage] = useState(1)

    const productPerPage = 12;
    const totalPages = Math.ceil(productos.length / productPerPage)

    const startIndex = (currentPage - 1) * productPerPage
    const endIndex = startIndex + productPerPage

    const productsToRender = productos.slice(startIndex, endIndex)


    return {
        currentPage,
        totalPages,
        setCurrentPage,
        productsToRender,
        loading
    }
}