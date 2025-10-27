import styles from "./News.module.css";
import NewsCard from "../props/NewsCard";
import { NewsCardData } from "../../script.js";
function News() {
    return (
        <section className="container">
            <div className={styles.news}>
                <div className={styles.newsTop}>
                    <div className={styles.ntText}>
                        <div className={styles.newspaper}>
                            <i className="fa-regular fa-newspaper"></i>
                        </div>
                        <h3>Объявления</h3>
                        <p>20.08.2024</p>
                        <h2>
                            Открыт наш первый региональный филиал в Ферганской
                            области!
                        </h2>
                    </div>
                    <div className={styles.ntButtons}>
                        <button>
                            <i className="fa-solid fa-angle-left"></i>
                        </button>
                        <button>
                            <i className="fa-solid fa-angle-right"></i>
                        </button>
                    </div>
                </div>
                <div className={styles.newsContent}>
                    <div className={styles.ncTop}>
                        <h1>Новости акционерного общества</h1>
                        <button>
                            Все новости{" "}
                            <i className="fa-solid fa-angle-right"></i>
                        </button>
                    </div>
                    <div className={styles.card}>
                        {NewsCardData.map((item) => (
                            <NewsCard key={item.id} {...item} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default News;
