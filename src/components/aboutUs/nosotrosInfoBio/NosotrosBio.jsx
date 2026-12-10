import styles from "../nosotrosInfoContain/nosotrosInfoContain.module.css"

export const NosotrosBio = () => {
    return (
        <div className={`${styles.nosotros__parrafoContain} nosotros__parrafoContain`}>
            <p>
                Soy Hernan Cajaraville, martillero público especializado en
                remates de
            </p>
            <p>
                antiguedades, con más de 40 años de experiencia en el rubro.
            </p>
        </div>
    )
}