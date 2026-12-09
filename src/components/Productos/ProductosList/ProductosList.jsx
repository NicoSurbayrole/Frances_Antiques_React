import styles from "./productosList.module.css"

import { Link, useLocation } from "react-router"
import { useBlockScroll } from "../../../hooks/useBlockScroll.js"
import { Loading } from "../../Loading/LoadingRender/Loading.jsx"

export const ProductosList = ({ products, loading }) => {
    const location = useLocation()    
    useBlockScroll(location.pathname === "/productos" && loading)
    return (
        <>
            {
                loading ? <Loading /> : (
                    products.map((producto) => (
                        <div key={producto.id} className={styles.product__card}>
                            <div>
                                <img className={styles.product__img} src={producto.img_url} alt={producto.nombre} />
                            </div>
                            <div className={styles.product__info}>
                                <h3 className={styles.product__title}>{producto.nombre}</h3>
                                <small className={styles.product__precio}>Precio: ${producto.precio_ars}</small>
                                <button data-id={producto.id} className={styles.product__btnVerProducto}><Link to={`/producto/${producto.id}`}>
                                    Ver Producto
                                </Link>
                                </button>
                            </div>
                        </div>
                    ))
                )
            }
        </>
    )
}