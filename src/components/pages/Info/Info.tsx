import styles from "./Info.module.scss";

const Info = () => {
  return (
    <div className={styles.Info}>
      <div className={styles.container}>
        <div className={styles.Info__content}>
          <h3>Shipping</h3>
          <h5>California</h5>
          <p>Free delivery within 1 business day.</p>
          <h5>Rest of the US</h5>
          <p>Free delivery within 3-5 days.</p>
          <h5>After you order</h5>
          <p>
            We ship from Los Angeles, CA. Our manager will contact you to
            confirm the delivery address and time.
          </p>
        </div>
        <div className={styles.Info__content}>
          <h3>Payment</h3>
          <p>
            This is a demo store, so no payment is taken and no products are
            shipped. You can add products to the cart and place a test order to
            see how it works.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Info;
