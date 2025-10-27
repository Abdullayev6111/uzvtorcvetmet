import styles from "./MapSec.module.css";
import MapImg from "../../assets/images/map-img.svg";
import minMapImg from "../../assets/images/Map-img.png";
import logo from "../../assets/images/logo.svg";
function MapSec() {
    return (
        <section className="container">
            <div className={styles.mapSec}>
                <h1>Региональная карта</h1>
                <div className={styles.mapContent}>
                    <div className={styles.mapContentLeft}>
                        <div className={styles.mapContentLeftTop}>
                            <div className={styles.buttons}>
                                <button>Филиалы</button>
                                <button>Мобильные точки</button>
                                <button>Региональные филиалы</button>
                            </div>
                            <select>
                                <option>Выберите регион</option>
                            </select>
                        </div>
                        <img src={MapImg} alt="" />
                    </div>
                    <div className={styles.mapContentRight}>
                        <div className={styles.mapContentRightTop}>
                            <h1>АО «УЗВТОРЦВЕТМЕТ» Ферганский филиал</h1>
                            <img src={logo} alt="" />
                        </div>
                        <div className={styles.mapContentRightCenter}>
                            <h1>
                                <span>Директор центра:</span> <br />
                                Хуррамов Санджар Кобилович
                            </h1>
                            <h1>
                                <span>Телефон:</span> <br />
                                +998 90 145 45-12
                            </h1>
                            <h1>
                                <span>Электронная почта:</span> <br />
                                sanjarkhurramov@gmail.com
                            </h1>
                            <h1>
                                <span>Адрес:</span> <br />
                                Фергана, ул. Голос Узбекистана, 16В
                            </h1>
                        </div>
                        <div className={styles.mapContentRightBottom}>
                            <img src={minMapImg} alt="" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default MapSec;
