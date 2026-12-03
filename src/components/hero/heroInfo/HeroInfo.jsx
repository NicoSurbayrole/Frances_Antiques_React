import styles from "./HeroInfo.module.css";


export const HeroInfo = () => {
    return (
        <div className={`${styles.hero__parrafoContainer} hero__parrafoContainer `}>
            <p>Descubrí piezas únicas de coleccion, tasaciones profecionales y</p>
            <p>remates online con más de 40 años de trayectoria</p>
        </div>
    )
}