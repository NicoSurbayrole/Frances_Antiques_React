import styles from "./contactoCards.module.css"
import { ContactoInfo } from "../ContactoInfo/ContactoInfo.jsx"
import { ContactoHorarios } from "../ContactoHorarios/ContactoHorarios.jsx"
import { ContactoRedes } from "../ContactoRedes/ContactoRedes.jsx"


export const ContactoCards = () => {
    return (
        <article className={`${styles.section__articleContacto} section__articleContacto`}>
            <ContactoInfo />
            <ContactoHorarios />
            <ContactoRedes />
        </article>
    )
}