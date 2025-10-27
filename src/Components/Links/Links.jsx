import LinksCard from "../props/LinksCard";
import { LinksData } from "../../script.js";
import styles from "./Links.module.css";

function Links() {
    return (
        <section className="container">
            <div className={styles.links}>
                <h1>Полезные ссылки</h1>
                <div className={styles.linksContent}>
                    {LinksData.map((item) => (
                        <LinksCard key={item.id} {...item} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Links;
