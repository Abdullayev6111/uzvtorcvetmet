import styles from "../Gallery/Gallery.module.css";

function GalleryCard({ img, shadow, logo, text }) {
    return (
        <section className={styles.galleryCard}>
            <div className={styles.logos}>
                <img src={logo} alt="" />
            </div>
            <img src={img} className={styles.mainImg} alt="" />
            <img src={shadow} className={styles.shadow} alt="" />
            <h4>{text}</h4>
        </section>
    );
}

export default GalleryCard;
