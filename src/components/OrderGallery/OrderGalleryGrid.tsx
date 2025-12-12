import React from "react";
import styles from "./OrderGallery.module.css";

import img1 from "../../assets/img/1/section2 (1).png";
import img2 from "../../assets/img/1/section2 (2).png";
import img3 from "../../assets/img/1/section2 (3).png";
import img4 from "../../assets/img/1/section2 (4).png";
import img5 from "../../assets/img/1/section2 (5).png";
import img6 from "../../assets/img/1/section2 (6).png";
import img7 from "../../assets/img/1/section2 (7).png";
import img8 from "../../assets/img/1/section2 (8).png";
import img9 from "../../assets/img/1/section2 (9).png";

const OrderGalleryGrid: React.FC = () => {
  const images: string[] = [
    img1,
    img2,
    img3,
    img4,
    img5,
    img6,
    img7,
    img8,
    img9,
  ];

  return (
    <div className={styles.order__galleryGrid}>
      {images.map((src: string, index: number) => (
        <img
          key={index}
          className={styles.order__galleryItem}
          src={src}
          alt="Фото заказа"
        />
      ))}
    </div>
  );
};

export default OrderGalleryGrid;
