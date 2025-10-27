import styles from "./Hero.module.css";
function Hero() {
    return (
        <section className="container">
            <div className={styles.hero}>
                <div className={styles.heroContent}>
                    <button>
                        <svg
                            width="6"
                            height="6"
                            viewBox="0 0 6 6"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <circle
                                opacity="0.8"
                                cx="3"
                                cy="3"
                                r="3"
                                fill="white"
                            />
                        </svg>
                        Новости
                    </button>
                    <h1>
                        Акционерное общество «Узвторцветмет» принимает от
                        юридических и физических лиц отходы бытовой и
                        электронной техники.
                    </h1>
                    <p>01 сентябрь 2025</p>
                </div>
            </div>
        </section>
    );
}

export default Hero;
