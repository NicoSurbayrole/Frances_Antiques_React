import styles from "./nosotrosInfoNewsletter.module.css"

export const NosotrosNewsletter = () => {
    return (
        <div className={styles.nosotrosSuscribite}>
            <h4 className={styles.nosotrosSuscribite__title}>
                SUSCRIBITE A NUESTRO NEWSLETTER
            </h4>
            <form className={styles.nosotrosSuscribite__form}>
                <input type="text" name="catalogo" id="catalogo" placeholder="Correo electronico" />
                <button className={styles.nosotros__form_btn} type="submit">
                    SUSCRIBIRSE
                </button>
            </form>
        </div>
    )
}