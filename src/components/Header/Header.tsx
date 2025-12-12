import React from "react";
import styles from "./Header.module.css";

import img1 from "../../assets/img/head/1.png";
import img2 from "../../assets/img/head/2.png";

const Header: React.FC = () => {
  return (
    <header className={styles.shell}>
      <div className={styles.wrap}>
        <div className={styles.layout}>

          <div className={styles.brandBlock}>
            <div className={styles.brandText}>
              <div className={styles.brandTitle}>Сладкий сундук</div>
            </div>
          </div>

          <div className={styles.infoBlock}>

            <div className={styles.itemBox}>
              <div className={styles.contactRow}>
                <img src={img1} alt="Адрес" className={styles.icon} />
                <div className={styles.meta}>
                  г. Санкт Петербург, <br />
                  ул. Куйбышева 31
                </div>
              </div>
            </div>

            <div className={styles.itemBox}>
              <img src={img2} alt="Телефон" className={styles.icon} />
              <div className={styles.telGroup}>
                <div className={styles.tel}>8 (812) 844-95-49</div>
                <div className={styles.meta}>Ежедневно с 9:00 до 20:00</div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;
