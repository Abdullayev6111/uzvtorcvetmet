import styles from "./Products.module.css";
import ProductsCard from "../props/ProductsCard";
import { ProductsData } from "../../script.js";

function Products() {
    return (
        <section className="container">
            <div className={styles.products}>
                <div className={styles.productsTop}>
                    <h2>Наша продукция</h2>
                    <button>
                        Все публикации{" "}
                        <i className="fa-solid fa-angle-right"></i>
                    </button>
                </div>
                <div className={styles.productsContent}>
                    {ProductsData.map((item) => (
                        <ProductsCard key={item.id} {...item} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Products;
