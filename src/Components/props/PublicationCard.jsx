import styles from "../Publication/Publication.module.css";
function PublicationCard({ img, title, date, size }) {
    return (
        <section className={styles.publicationCard}>
            <img src={img} alt="" />
            <div className={styles.cardContent}>
                <h1>{title}</h1>
                <div className={styles.cardBottom}>
                    <h6>{size}</h6>
                    <p>{date}</p>
                </div>
            </div>
        </section>
    );
}

export default PublicationCard;
