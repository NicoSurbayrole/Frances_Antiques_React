import styles from "./heroTitle.module.css";

export const HeroTitle = () => {
    return (
        <>
            <div>
                <h1 className={`${styles.hero__title} hero__title`}>EL FRANCÉS ANTIQUES</h1>
            </div>
            <h2 className={`${styles.hero__subTitle} hero__subTitle`}>ARTE. DECO Y ANTIGUEDADES CON HISTORIA</h2>
        </>
    )
}