import styles from "./footerContacto.module.css"

export const FooterContacto = () => {
    return (
        <div className={`${styles.footer__colum} footer__colum`}>
            <span className={`${styles.footer__contactoTitle} ${styles.footer__title} footer__title`}>Contacto</span>
            <div className={`${styles.footer__ubicacion} footer__ubicacion`}>
                <span>Inclán 3064, CABA </span>
                <span>+54 11 59201577 </span>
                <span>cajaravillehernan@gmail.com </span>
            </div>
        </div>
    )
}