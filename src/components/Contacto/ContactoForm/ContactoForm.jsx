import styles from "./contactoForm.module.css"


export const ContactoForm = () => {
    return (
        <form className={`${styles.contacto__form} contacto__form`} action="">
            <label className={styles.contacto__label} htmlFor="nombre">Nombre Completo</label>
            <input className={styles.contacto__input} id="nombre" name="nombre" type="text" placeholder="Tu nombre" />
            <label className={styles.contacto__label} htmlFor="email">Correo Electronico</label>
            <input className={styles.contacto__input} id="email" name="email" type="email" placeholder="tu@correo.com" />
            <label className={styles.contacto__label} htmlFor="telefono">Telefono</label>
            <input className={styles.contacto__input} id="telefono" form="telefono" type="tel" placeholder="+54 11 1234 5678" />
            <label className={styles.contacto__label} htmlFor="asunto">Asunto</label>
            <select defaultValue="na" className={`${styles.contacto__input} ${styles.contacto__inputSelect}`} name="asunto" id="asunto">
                <option value="na" hidden>Seleccione un asunto</option>
                <option value="tasacion">tasacion</option>
                <option value="producto">producto</option>
                <option value="otra">otra</option>
            </select>
            <label className={styles.contacto__label} htmlFor="mensaje">Mensaje</label>
            <textarea className={`${styles.contacto__input} ${styles.contacto__inputTextarea}`} name="mensaje" id="mensaje"
                placeholder="Escrube tu mensaje..."></textarea>
            <button className={styles.contacto__btn}>Enviar Mensaje</button>
        </form>
    )
}