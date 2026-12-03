import styles from "./heroBtn.module.css";
import { Link } from "react-router-dom";

export const HeroBtn = () => {
    return (
        <Link to="/aboutUs">
            <button className={`${styles.hero__btn} hero__btn`}>CONOCENOS</button>
        </Link>
    )
}