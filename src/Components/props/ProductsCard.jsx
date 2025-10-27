import styles from "../Products/Products.module.css";

function ProductsCard({ img, title, price }) {
    return (
        <section className={styles.productCard}>
            <img src={img} alt="" />
            <h2>{title}</h2>
            <p>{price}</p>
        </section>
    );
}

export default ProductsCard;
