import styles from "./footerLinks.module.css"

export const FooterLinks = () => {
    return (
        <div className={`${styles.footer__colum} ${styles.footer__enlancesContainer} footer__colum`}>
            <span className={`${styles.footer__enlacesTitle} ${styles.footer__title} footer__title`}>Enlaces rápidos</span>
            <ul className={`${styles.footer__enlaces} footer__enlaces`}>
                <li className={`${styles.footer__listLink} footer__listLink`}><a href="./index.html">Inicio</a></li>
                <li className={`${styles.footer__listLink} footer__listLink`}><a href="#productos">Productos</a></li>
                <li className={`${styles.footer__listLink} footer__listLink`}><a href="#nosotros">Sobre Nosotros</a></li>
                <li className={`${styles.footer__listLink} footer__listLink`}><a href="#contacto">Contacto</a></li>
                <li className={`${styles.footer__listLink} footer__listLink`}><a href="https://elfrancesantiques.com.ar/sistema/app_Login/"
                    target="_blank">Sala de remates online</a></li>
            </ul>
        </div>
    )
}