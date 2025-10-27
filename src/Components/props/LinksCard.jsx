import styles from "../Links/Links.module.css";

function LinksCard({ img, title, link }) {
    return (
        <section className={styles.linksCard}>
            <img src={img} alt="" />
            <h4>{title}</h4>
            <p>
                <i className="fa-solid fa-link"></i>
                <a href="#">{link}</a>
            </p>
        </section>
    );
}

export default LinksCard;
