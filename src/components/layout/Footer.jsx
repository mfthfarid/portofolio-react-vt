import React from "react";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      {/* <p>©{new Date().getFullYear()} My Portfolio</p> */}
      <p>© Mfth Farid | All Rights Reserved</p>
    </footer>
  );
}

export default Footer;
