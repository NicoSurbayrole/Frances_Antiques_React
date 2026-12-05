import styles from  "./contactoTitle.module.css";

export const ContactoTitle = () => {
    return (
        <header className={styles.section__contactoHeader}>
            <h2 className={`${styles.section__contactoTitle} section__contactoTitle`}>CONTACTO</h2>
            <p className={`${styles.section__contactoParrafo} section__contactoParrafo`}>
                ¿Tenés alguna duda? Estamos para ayudarte. Ecribinos y te
                responderemos a la brevedad.</p>
        </header>
    )
}
