import styles from "./footerInfo.module.css"

export const FooterInfo = () => {
    return (
        <div className={`${styles.footer} ${styles.footer__colum} footer__colum`}>
            <div className={styles.footer__logoText}>
                <span className={`${styles.footer__logoIcon} footer__logoIcon`}>&#9886;</span>
                <a className={styles.footer_logoLink} href="">
                    <p className={`${styles.footer__logoTitle} footer__logoTitle`}>El Frances Antiques</p>
                    <span className={`${styles.footer__logoSubtitle} footer__logoSubtitle`}>Art & Deco</span>
                </a>
                <span className={`${styles.footer__logoIcon} footer__logoIcon`}>&#9887;</span>
            </div>
            <p className={`${styles.footer__iconParrafo} footer__iconParrafo`}>Tienda de antiguedades, arte y decoración con más de 40 años de trayectoria en
                CABA.</p>
        </div>
    )
}