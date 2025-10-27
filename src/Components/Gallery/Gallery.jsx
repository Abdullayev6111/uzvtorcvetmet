import GalleryCard from "../props/GalleryCard";
import { GalleryData } from "../../script.js";
import styles from "./Gallery.module.css";

function Gallery() {
    return (
        <section className="container">
            <div className={styles.gallery}>
                <div className={styles.galleryTop}>
                    <h1>Фотогаларея</h1>
                    <div className={styles.buttons}>
                        <button>
                            Все <i className="fa-solid fa-angle-right"></i>
                        </button>
                        <h1>Видеогаларея</h1>
                        <button>
                            Все <i className="fa-solid fa-angle-right"></i>
                        </button>
                    </div>
                </div>
                <div className={styles.galleryContent}>
                    {GalleryData.map((item) => (
                        <GalleryCard key={item.id} {...item} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Gallery;
