import type { JSX } from "react";
import styles from "./OrderGallery.module.css";

interface OrderGalleryTitleProps {
  title: string;
}

const OrderGalleryTitle = ({ title }: OrderGalleryTitleProps): JSX.Element => {
  return <h2 className={styles.order__galleryTitle}>{title}</h2>;
};

export default OrderGalleryTitle;
