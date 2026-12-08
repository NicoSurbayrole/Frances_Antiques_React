import styles from "./admin.module.css"
import { Link } from "react-router"


export const Admin = () => {
    return (
        <section className={styles.admin__main} >
            <div className={styles.panel__admin}>
                <div className={styles.admin__options}>
                    <Link className={styles.admin__links} to="/admin/agregarAdmin">
                        <button className={styles.admin__btn}>
                            Agrgear Admin
                        </button>
                    </Link>
                    <Link className={styles.admin__links} to="/admin/eliminarAdmin">
                        <button className={styles.admin__btn}>
                            Eliminar Admin
                        </button>
                    </Link>
                    <Link className={styles.admin__links} to="/admin/crearProducto.html">
                        <button className={styles.admin__btn}>
                            Crear Producto
                        </button>
                    </Link>
                    <Link className={styles.admin__links} to="/admin/eliminarProducto.html">
                        <button className={styles.admin__btn}>
                            Eliminar Producto
                        </button>
                    </Link>
                    <Link className={styles.admin__links} to="/admin/editarProducto.html">
                        <button className={styles.admin__btn}>
                            Editar Producto
                        </button>
                    </Link>
                </div>
            </div>
        </section>
    )
}