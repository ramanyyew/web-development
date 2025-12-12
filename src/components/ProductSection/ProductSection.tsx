import React, { useState } from "react";
import Title from "./ProductSectionTitle";
import styles from "./ProductSection.module.css";
import "../../App.css";

import ProductCounter from "./ProductCounter";

import img1 from "../../assets/img/2/1 (1).png";
import img2 from "../../assets/img/2/1 (2).png";
import img3 from "../../assets/img/2/1 (3).png";
import img4 from "../../assets/img/2/1 (4).png";
import img5 from "../../assets/img/2/1 (5).png";
import img6 from "../../assets/img/2/1 (6).png";
import img7 from "../../assets/img/2/1 (7).png";
import img8 from "../../assets/img/2/1 (8).png";
import img9 from "../../assets/img/2/1 (9).png";

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
}

const products: Product[] = [
  { id: 1, name: "Кремовый замок", description: "Нежный крем любого цвета на выбор, ванильная основа", price: "150 ₽/шт.", image: img1 },
  { id: 2, name: "Малиновый рай", description: "Воздушный крем, темная основа и ягода малины", price: "150 ₽/шт.", image: img2 },
  { id: 3, name: "Фейерверк", description: "Разноцветный крем, с бисквитной основой", price: "150 ₽/шт.", image: img3 },
  { id: 4, name: "Мыс безумия", description: "Разноцветная основа, стружка и нежный крем", price: "150 ₽/шт.", image: img4 },
  { id: 5, name: "Шоколадный мир", description: "Ореховая стружка, нежный крем и шоколадная основа", price: "150 ₽/шт.", image: img5 },
  { id: 6, name: "Слезы дракона", description: "Нежный крем любого цвета на выбор, вафельная основа", price: "150 ₽/шт.", image: img6 },
  { id: 7, name: "Летняя фантазия", description: "Украшения в форме сердец, для любимого человека", price: "150 ₽/шт.", image: img7 },
  { id: 8, name: "Облачная сказка", description: "Светлая основа, нежный крем со стружкой сверху", price: "150 ₽/шт.", image: img8 },
  { id: 9, name: "Темный рыцарь", description: "Темная основа, нежный крем и вкусные шарики", price: "150 ₽/шт.", image: img9 },
];

const ProductSection: React.FC = () => {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  return (
    <section className="products__section">
      <div className="layout">

        <Title>Для любых событий и дорогих вам людей</Title>

        <div className={styles.products__grid}>
          {products.map((product) => {
            const priceNumber = parseInt(product.price);
            const isCounterShown = activeCard === product.id;

            return (
              <div key={product.id} className={styles.product__card}>
                <div className={styles.product__image}>
                  <img src={product.image} alt={product.name} />
                </div>

                <div className={styles.product__details}>
                  <h3 className={styles.product__name}>{product.name}</h3>
                  <p className={styles.product__description}>{product.description}</p>

                  <div className={styles.product__footer}>
                    <span className={styles.product__price}>{product.price}</span>

                    {isCounterShown ? (
                      <ProductCounter
                        price={priceNumber}
                        onReset={() => setActiveCard(null)}
                      />
                    ) : (
                      <button
                        className={styles.product__button}
                        onClick={() => setActiveCard(product.id)}
                      >
                        Заказать
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default ProductSection;
