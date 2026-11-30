import styles from "./navLogin.module.css"

export const NavLogin = () => {
    return (
        <div id="login" className={styles.loginContainer}>
            <div id="user_log-icon" className={styles.user__logoContainer} title="iniciar sesion">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width="28px" heigth="28px"
                    strokeWidth="1.5" stroke="#111111" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round"
                        d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                </svg>
            </div>
            <span id="user_name" className={styles.user__name}></span>
            <button className={`${styles.btn__logOut} ${styles.isLogged}`} title="Cerrar Sesion">Cerrar Sesion</button>
        </div>
    )
}