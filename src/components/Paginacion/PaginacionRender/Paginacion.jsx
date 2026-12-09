import styles from "./paginacion.module.css"
import { PaginacionReenderBtn } from "../PaginacionReenderBtn/PaginacionReenderBtn"

import "../paginacionQuerys.css"

export const Paginacion = ({ totalPages, currentPage, onPageChange }) => {

    return (
        <div className={styles.paginacion__container}>
            <div className={`${styles.paginacion} paginacion`}>
                <button className={`${styles.btn__paginacion} btn__paginacion`} onClick={() => currentPage === 1 ? "" : onPageChange(currentPage - 1)} id="prev">⬅</button>
                <PaginacionReenderBtn totalPages={totalPages} onPageChange={onPageChange} currentPage={currentPage} />
                <button className={`${styles.btn__paginacion} btn__paginacion`} onClick={() => onPageChange(currentPage + 1)} id="next">➡</button>
            </div>
        </div>
    )
}