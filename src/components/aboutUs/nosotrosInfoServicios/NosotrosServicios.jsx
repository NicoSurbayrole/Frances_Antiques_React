import styles from "../nosotrosInfoContain/nosotrosInfoContain.module.css"

export const NosotrosServicios = () => {
    return (
        <div className={`${styles.nosotros__parrafoContain} nosotros__parrafoContain`}>
            <p>
                Realizamos tasaciones profecionales y organizamos remates online
            </p>
            <p>
                periódicamente. Suscribite a nuestro newsletter para enterarte a
                tiempo de
            </p>
            <p>nuestros próximos eventos y novedades.</p>
        </div>
    )
}