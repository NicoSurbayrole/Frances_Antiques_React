import styles from "./nosotrosInfoNewsletter.module.css"

export const NosotrosNewsletter = () => {
    return (
        <div class={styles.nosotrosSuscribite}>
            <h4 class={styles.nosotrosSuscribite__title}>
                SUSCRIBITE A NUESTRO NEWSLETTER
            </h4>
            <form class={styles.nosotrosSuscribite__form}>
                <input type="text" name="catalogo" id="catalogo" placeholder="Correo electronico" />
                <button class={styles.nosotros__form_btn} type="submit">
                    SUSCRIBIRSE
                </button>
            </form>
        </div>
    )
}