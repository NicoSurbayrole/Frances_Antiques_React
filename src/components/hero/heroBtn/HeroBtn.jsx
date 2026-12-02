import styles from "./heroBtn.module.css";


export const HeroBtn = () => {
    return (
        <a href="#nosotros">
            <button className={styles.hero__btn}>CONOCENOS</button>
        </a>
    )
}