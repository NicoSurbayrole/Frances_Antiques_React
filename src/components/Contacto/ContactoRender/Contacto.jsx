import styles from "./contacto.module.css"
import { ContactoTitle } from "../ContactoTitle/ContactoTitle"
import { ContactoForm } from "../ContactoForm/ContactoForm"
import { ContactoCards } from "../ContactoCards/ContactoCards"
import "../contactoQuerys.css"

export const Contacto = () => {
    return (
        <section id="contacto" className={`${styles.section__contacto} section__contacto`}>
            <ContactoTitle />
            <div className={`${styles.section__formContainer} section__formContainer`}>
                <ContactoForm />
                <ContactoCards />
            </div>
        </section>
    )
} 