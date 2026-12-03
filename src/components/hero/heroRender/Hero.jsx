import styles from "./hero.module.css"
import { HeroTitle } from "../heroTitle/HeroTitle.jsx"
import { HeroInfo } from "../heroInfo/HeroInfo.jsx"
import { HeroBtn } from "../heroBtn/HeroBtn.jsx"
import "../heroQuerys.css"

export const Hero = () => {
    return (
        <section id="hero" className={`${styles.hero} hero`}>
            <HeroTitle />
            <HeroInfo />
            <HeroBtn />
        </section>
    )
}