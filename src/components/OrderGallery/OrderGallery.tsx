import React from "react";
import styles from "./OrderGallery.module.css";
import OrderGalleryGrid from "./OrderGalleryGrid";
import OrderGalleryParagraph from "./OrderGalleryParagraph";
import OrderGalleryTitle from "./OrderGalleryTitle";

const OrderGallery: React.FC = () => {
  return (
    <section className={styles.order__gallery}>
      <div className={styles.order__galleryHeader}>
        <OrderGalleryTitle title="Сделали более 3.000 заказов за 2 года" />


        <OrderGalleryParagraph text="Посмотрите фото реальных заказов из нашего Instagram" />
      </div>

      <OrderGalleryGrid />
    </section>
  );
};

export default OrderGallery;
