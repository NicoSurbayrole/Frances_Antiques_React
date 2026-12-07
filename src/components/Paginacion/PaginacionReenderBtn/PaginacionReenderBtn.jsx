import styles from "./paginacionReenderBtn.module.css"

export const PaginacionReenderBtn = ({totalPages, currentPage, onPageChange}) => {
    return (
        <div className={styles.btn__numberContainer} id="number__pagination">
            {Array.from({ length: totalPages }, (_, index) => {
                const page = index + 1
                return (
                    <button
                        key={page}
                        className={`${styles.btn__numberPagination} ${currentPage === page ? styles.isActive : ""}`}
                        onClick={() => onPageChange(page)}>
                        {page}
                    </button>
                )
            })}
        </div>
    )
}