import styles from "./nosotros.module.css"
import { NosotrosInfoContain } from "../nosotrosInfoContain/NosotrosInfoContain"
import { NosotrosTitle } from "../nosotrosTitle/NosotrosTitle"
import { NosotrosImg } from "../nosotrosImg/NosotrosImg"
import "../nosotrosQuerys.css"

export const Nosotros = () => {
    return (
        <section id="nosotros" className={`${styles.nosotros} nosotros`}>
            <NosotrosTitle />
            <div className={`${styles.nosotros__articleImg_contain} nosotros__articleImg_contain`}>
                <NosotrosImg />
                <NosotrosInfoContain />
            </div>
        </section>
    )
}