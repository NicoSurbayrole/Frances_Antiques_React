import { NosotrosInfoTitle } from "../nosotrosInfoTitle/NosotrosInfoTitle.jsx" 
import { NosotrosBio } from "../nosotrosInfoBio/NosotrosBio.jsx"
import { NosotrosPropuesta } from "../nosotrosInfoPropuesta/NosotrosPropuesta.jsx"
import { NosotrosServicios } from "../nosotrosInfoServicios/NosotrosServicios.jsx"
import { NosotrosNewsletter } from "../nosotrosInfoNewsletter/NosotrosNewsletter.jsx"
import styles from "./nosotrosInfoContain.module.css"

export const NosotrosInfoContain = () => {
    return (
        <article className={`${styles.nosotros__articleInfo_contain} nosotros__articleInfo_contain`}>
            <NosotrosInfoTitle />
            <NosotrosBio />
            <NosotrosPropuesta />
            <NosotrosServicios />
            <NosotrosNewsletter />
        </article>
    )
}