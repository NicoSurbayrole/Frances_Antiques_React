import styles from "./navMenuResponsive.module.css"

export const NavMenuResponsive = () => {
    return (
        <div className={`${styles.header__menuContainer} header__menuContainer`}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" height="25px"
                stroke="#c69d23" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round"
                    d="M3.75 5.25h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5" />
            </svg>
        </div>
    )
}