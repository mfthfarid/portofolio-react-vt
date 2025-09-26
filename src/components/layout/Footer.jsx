import React from "react";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} My Portfolio</p>
    </footer>
  );
}

export default Footer;
