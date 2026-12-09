import styles from "./productosFilter.module.css";
import { getCategories } from "../../../utils/categorias/getCategorias.js"
import { useSearchParams } from "react-router";

export const ProductosFilter = ({ productos }) => {
    const [, setSearchParams] = useSearchParams()
    const categorias = getCategories(productos)

    const handleCategory = (e) => {
        const categoria = e.target.value;
        if (!categoria || categoria === "all") {
            setSearchParams({})
        } else {
            setSearchParams({ categoria })
        }
    }

    return (
        <div className={styles.productos__filtros}>
            <h3 className={styles.productos__filtrosTitle}>Catálogo de productos</h3>
            <select onChange={(e) => handleCategory(e)} className={styles.productos__filtrosSelect} name="Categoria">
                <option value="all">Todas las Categorias</option>
                {
                    categorias.map((categoria) => (<option key={categoria} value={categoria}>{categoria}</option>))
                }
            </select>
        </div>
    )
}