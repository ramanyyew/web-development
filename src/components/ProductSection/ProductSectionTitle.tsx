import React, { ReactNode } from "react";
import styles from "./ProductSection.module.css";

interface TitleProps {
  children: ReactNode;
}

const Title: React.FC<TitleProps> = ({ children }) => {
  return (
    <h2 className={styles.section__heading}>
      {children}
    </h2>
  );
};

export default Title;
