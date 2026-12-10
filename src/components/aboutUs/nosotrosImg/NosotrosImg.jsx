import styles from "./nosotrosImg.module.css"
import hernanIA from "../../../assets/Hernan_Cajaraville_IA.png"

export const NosotrosImg = () => {
    return (
        <article className="nosotros__articleImg">
            <img className={styles.nosotros__articleImg} src={hernanIA}
            alt="Hernan Cajaraville - El Frances Antiques" />
        </article>
    )
}