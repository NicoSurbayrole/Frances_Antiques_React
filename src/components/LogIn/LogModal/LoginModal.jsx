import styles from "./loginModal.module.css"
import { useState, useContext } from "react"
import { getSingleUser } from "../../../utils/user/getSingleUser"
import { UserContext } from "../../../context/User/UserContext"
import { Link } from "react-router"
import Swal from "sweetalert2"


export const LoginModal = ({ onClose }) => {
    const { setUser } = useContext(UserContext)
    const [error, setError] = useState(false)
    const inputClass = error ? styles.log__inputError : styles.log__input

    const handleSubmit = async (e) => {
        e.preventDefault()

        const formData = new FormData(e.target)
        const email = formData.get("email")
        const password = formData.get("password")
        const userFilter = await getSingleUser(email, password)

        if (userFilter) {
            setUser(userFilter)
            setError(false)
            onClose()
            Swal.fire({
                title: "Sesion Iniciada!",
                icon: "success",
                timer: 2000,
                showConfirmButton: false,
                background: "#0F0F0F",
                color: "#C69D23",
            });
            e.target.reset()
        } else {
            setError(true)
        }
    }

    return (
        <div className={`${styles.login__blur} ${styles.isActive}`} onClick={onClose}>
            <div className={styles.login__modal} onClick={(e) => e.stopPropagation()}>
                <form onSubmit={handleSubmit} className={styles.log__form} action="">
                    <label className={styles.log_title} htmlFor="email">
                        Email
                    </label>
                    <input
                        className={inputClass}
                        name="email"
                        id="email"
                        type="email"
                        required
                    />
                    {error && <small className={styles.log__error}>Usuario o Contraseña incorrectos</small>}
                    <label className={styles.log_title} htmlFor="password">
                        Contraseña
                    </label>
                    <input
                        className={inputClass}
                        name="password"
                        id="password"
                        type="password"
                        required
                    />
                    {error && <small className={styles.log__error}>Usuario o Contraseña incorrectos</small>}
                    <button id="login_btn" className={styles.log__btn} type="submit">
                        Iniciar sesión
                    </button>
                    <div className={styles.log__registesContain}>
                        <span>¿Todavía no te registraste?</span>
                        <Link onClick={onClose} className={styles.log__registerLink} to="/registro">
                            Registrarse!
                        </Link>
                    </div>
                </form>
            </div>
        </div>

    )
}