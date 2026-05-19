import style from "../styles/Banner.module.css";

const Banner = () => {
    return (
        <div className={style.banner}>
            <h1>Gestion des Livres 📚</h1>
            <h3>Bienvenue dans notre application de gestion de livres !</h3>
        </div>
    );
};

export default Banner;
