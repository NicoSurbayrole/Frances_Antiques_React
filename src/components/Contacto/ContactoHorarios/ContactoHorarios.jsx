import styles from "./contactoHorarios.module.css"

export const ContactoHorarios = () => {
    return (
        <div className={`${styles.contacto__cardContain} contacto__cardContain contacto__cardContain_horarios `}>
            <h3 className={`${styles.contacto__cardTitle} contacto__cardTitle`}>HORARIOS DE ATENCION</h3>
            <div className={`${styles.contacto__cardInfo} contacto__cardInfo ${styles.contacto__cardInfo_horarios}`}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                    stroke="currentColor" className="size-6">
                    <path stroke-linecap="round" stroke-linejoin="round"
                        d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
                <div>
                    <p>Lunes a Viernes: 9:00 - 18:00</p>
                    <p>Sabados : 10:00 - 14:00</p>
                    <p>Domingos: Cerrado</p>
                </div>
            </div>
        </div>
    )
}