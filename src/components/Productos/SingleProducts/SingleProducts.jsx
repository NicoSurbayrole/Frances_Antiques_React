import styles from "./singleProducts.module.css"

import { useContext } from "react"
import { ProductosContext } from "../../../context/ProductosContext"
import { useParams } from "react-router"
import { getSingleProduct } from "../../../utils/productos/getSingleProduct.js"

console.log(styles);


export const SingleProduts = () => {
    const { productos, loading } = useContext(ProductosContext)
    const { id } = useParams()

    const filteredProduct = getSingleProduct(productos, id);

    return (
        <div className={styles.singleProduct}>
            {
                loading ? <p>Cargando productos </p> :
                    (
                        filteredProduct.map((producto) => (
                            <div className={styles.producto__contain} key={producto.id}>
                                <div className={styles.producto__imgContain}>
                                    <img className={styles.producto__img} src={producto.img_url} alt={producto.nombre} />
                                </div>
                                <div className={styles.producto__info}>
                                    <h2 className={styles.producto__title}>{producto.nombre}</h2>
                                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rem nemo tempora tenetur ratione, sit quo, ipsum harum minima voluptatem corrupti sint veniam nam quibusdam exercitationem aspernatur nobis, porro alias? Deleniti!</p>
                                    <div className={styles.producto__detail}>
                                        <small>Precio: ${producto.precio_ars}</small>
                                        <small>Stock: {producto.stock}</small>
                                    </div>
                                    <button className={styles.producto__btnCarrito}>AGREGAR AL CARRITO</button>
                                </div>
                            </div>
                        ))
                    )}
        </div>
    )
}