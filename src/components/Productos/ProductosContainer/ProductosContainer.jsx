import styles from "./productosContain.module.css"

import { ProductosList } from "../ProductosList/ProductosList.jsx";

export const ProductosContain = ({products, loading}) => {


    return (
        <div className={styles.container}>
            <div className={styles.productos__container}>
                <ProductosList products={products} loading={loading} />
            </div>
        </div>
    )
}