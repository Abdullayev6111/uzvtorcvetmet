import styles from "./Footer.module.css";
import footerMap from "../../assets/images/footer-map.png";
import logo from "../../assets/images/logo-group.svg";
function Footer() {
    return (
        <section className="container">
            <div className={styles.footer}>
                <div className={styles.footerContent}>
                    <div className={styles.fcLeft}>
                        <img src={logo} alt="" />
                        <div>
                            <p>Социальные сети сообщества:</p>
                            <div className={styles.brands}>
                                <a href="https://www.instagram.com/">
                                    <i className="fa-brands fa-instagram"></i>
                                </a>
                                <a href="https://telegram.org/">
                                    <i className="fa-brands fa-telegram"></i>
                                </a>
                                <a href="https://www.facebook.com/">
                                    <i className="fa-brands fa-facebook"></i>
                                </a>
                                <a href="https://www.youtube.com/">
                                    <i className="fa-brands fa-youtube"></i>
                                </a>
                                <a href="https://x.com/">
                                    <i className="fa-brands fa-x-twitter"></i>
                                </a>
                            </div>
                        </div>
                        <p>
                            При использовании материалов данного сайта ссылка на
                            наш сайт обязательна
                        </p>
                    </div>
                    <div className={styles.fcCenter}>
                        <div>
                            <h4>Электронная почта:</h4>
                            <h1>
                                <i className="fa-solid fa-envelope"></i>
                                info@uzvtorcvetmet.uz
                            </h1>
                        </div>
                        <div>
                            <h4>Номер телефона:</h4>
                            <h1>
                                <i className="fa-solid fa-phone"></i>
                                +998 99 444-06-50
                            </h1>
                        </div>
                        <div>
                            <h4>Адрес:</h4>
                            <h1>
                                <i className="fa-solid fa-location-dot"></i>
                                г. Ташкент, Янгихаётский район, Южная промзона
                            </h1>
                        </div>
                    </div>
                    <div className={styles.fcRight}>
                        <p>На карте:</p>
                        <img src={footerMap} alt="" />
                    </div>
                </div>
                <div className={styles.footerBottom}>
                    <h3>© АО "УЗВТОРЦВЕТМЕТ". Все права защищены</h3>
                    <h4>
                        <span>Разработано:</span> Online Service Group
                    </h4>
                </div>
            </div>
        </section>
    );
}

export default Footer;
