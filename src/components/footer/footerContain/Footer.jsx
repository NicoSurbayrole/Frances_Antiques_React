import styles from "./footer.module.css"
import { FooterLinks } from "../footerLinks/FooterLinks.jsx"
import { FooterContacto } from "../footerContacto/FooterContacto.jsx"
import { FooterDerechosReservados } from "../footerDerechosReservados/FooterDerechosReservados.jsx"
import { FooterInfo } from "../footerInfo/FooterInfo.jsx"
import { FooterRedes } from "../footerRedes/FooterRedes.jsx"
import "../footerQuerys.css"

export const Footer = () => {
    return (
        <footer>
            <div className={`${styles.footer__container} footer__container`}>
                <FooterInfo />
                <FooterLinks />
                <FooterContacto />
                <FooterRedes />
            </div>
            <FooterDerechosReservados />
        </footer>
    )
}