import styles from "../News/News.module.css";

function NewsCard({ img, title, date, views }) {
    return (
        <section className={styles.NewsCard}>
            <img src={img} alt="" />
            <div className={styles.nCardText}>
                <h1>{title}</h1>
            </div>
            <div className={styles.nCardBottom}>
                <h5>
                    <i className="fa-solid fa-calendar-days"></i>
                    {date}
                </h5>
                <p>
                    <i className="fa-solid fa-eye"></i>
                    {views}
                </p>
            </div>
        </section>
    );
}

export default NewsCard;
