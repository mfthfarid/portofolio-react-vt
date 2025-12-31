import React, { useState, useEffect } from "react";
import styles from "./Navbar.module.css";

function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section[id]");
      const scrollY = window.scrollY;

      sections.forEach((section) => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute("id");

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          setActiveSection(sectionId);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={styles.navbar}>
      <h1>My Portfolio</h1>
      <ul>
        <li>
          <a
            href="#hero"
            className={activeSection === "hero" ? styles.active : ""}>
            Home
          </a>
        </li>
        {/* <li>
          <a
            href="#about"
            className={activeSection === "about" ? styles.active : ""}>
            Tentang
          </a>
        </li> */}
        {/* <li>
          <a
            href="#skills"
            className={activeSection === "skills" ? styles.active : ""}>
            Skills
          </a>
        </li> */}
        {/* <li>
          <a
            href="#experience"
            className={activeSection === "experience" ? styles.active : ""}>
            Pengalaman
          </a>
        </li> */}
        {/* <li>
          <a
            href="#education"
            className={activeSection === "education" ? styles.active : ""}>
            Pendidikan
          </a>
        </li> */}
        <li>
          <a
            href="#projects"
            className={activeSection === "projects" ? styles.active : ""}>
            Projek
          </a>
        </li>
        <li>
          <a
            href="#contact"
            className={activeSection === "contact" ? styles.active : ""}>
            Kontak
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
