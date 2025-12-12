import React, { useState } from "react";
import styles from "./ProductSection.module.css";

interface ProductCounterProps {
  price: number;
  onReset: () => void;
}

const ProductCounter: React.FC<ProductCounterProps> = ({ price, onReset }) => {
  const [count, setCount] = useState(1);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => {
    if (count === 1) {
      onReset(); 
    } else {
      setCount(prev => prev - 1);
    }
  };

  return (
    <div className={styles.counter}>
      <button onClick={decrement} className={styles.btn}>−</button>
      <span className={styles.value}>{count}</span>
      <button onClick={increment} className={styles.btn}>+</button>

      <div className={styles.total}>
        {price * count} ₽
      </div>
    </div>
  );
};

export default ProductCounter;
