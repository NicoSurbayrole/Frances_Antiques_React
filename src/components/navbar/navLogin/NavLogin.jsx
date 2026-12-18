import styles from "./navLogin.module.css"
import { useState, useContext } from "react"
import { LoginModal } from "../../LogIn/LogModal/LoginModal";
import { UserContext } from "../../../context/User/UserContext";
import Swal from "sweetalert2";

export const NavLogin = () => {
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const { user, setUser } = useContext(UserContext)

    const isLogged = Boolean(user);

    const handleLoggOut = () => {
        Swal.fire({
            title: "Sesion Cerrada!",
            icon: "success",
            timer: 2000,
            showConfirmButton: false,
            background: "#0F0F0F",
            color: "#C69D23",
        });
        setUser(null)
    }

    return (
        <>
            <div id="login" className={styles.loginContainer}>
                {
                    !isLogged ? (
                        <div onClick={() => setIsLoginOpen(true)} id="user_log-icon" className={`${styles.user__logoContainer} user__logoContainer`} title="iniciar sesion">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width="24px" height="24px"
                                strokeWidth="1.5" stroke="#111111" className="size-6 ">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                            </svg>
                        </div>
                    ) : (
                        <>
                            <span id="user_name" className={`${styles.user__name} user__name`}>Bienvenido:{user.name}</span>
                            <button onClick={handleLoggOut} className={`${styles.btn__logOut} btn__logOut`} title="Cerrar Sesion">Cerrar Sesion</button>
                        </>
                    )
                }
            </div>
            {isLoginOpen && <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />}
        </>
    )
}