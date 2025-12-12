import type { JSX } from "react";
import styles from "./OrderGallery.module.css";

interface OrderGalleryParagraphProps {
  text: string; 
}

const OrderGalleryParagraph = ({ text }: OrderGalleryParagraphProps): JSX.Element => {
  return <p className={styles.order__galleryDescription}>{text}</p>;
};

export default OrderGalleryParagraph;
