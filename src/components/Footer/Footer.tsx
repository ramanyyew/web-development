import React from "react";
import styles from "./Footer.module.css";

const Footer: React.FC = () => {
  return (
    <footer className={styles.wrapper}>
      <div className={styles.inner}>
        <div className={styles.body}>
          
          <ul className={styles.linksBlock}>
            <li>
              <a href="#" className={styles.linkItem}>
                Согласие на обработку данных
              </a>
            </li>

            <li>
              <a href="#" className={styles.linkItem}>
                Служба поддержки
              </a>
            </li>

            <li>
              <a href="#" className={styles.linkItem}>
                Политика конфиденциальности
              </a>
            </li>
          </ul>

          <p className={styles.legalInfo}>
            © nazvaniesaita.ru, 2054 | Название компании или ИП ОГРН 0000000000000
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
