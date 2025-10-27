import PublicationCard from "../props/PublicationCard.jsx";
import { PublicationData } from "../../script.js";
import styles from "./Publication.module.css";
function Publication() {
    return (
        <section className="container">
            <div className={styles.publication}>
                <div className={styles.publicationTop}>
                    <h2>Публикации</h2>
                    <button>
                        Все публикации{" "}
                        <i className="fa-solid fa-angle-right"></i>
                    </button>
                </div>
                <div className={styles.card}>
                    {PublicationData.map((item) => (
                        <PublicationCard key={item.id} {...item} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Publication;
