import React from "react";
import styles from "./App.module.css";

import Navbar from "../src/components/layout/Navbar";
import Footer from "../src/components/layout/Footer";

import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Experience from "./components/sections/Experience";
import Education from "./components/sections/Education";
import Projects from "./components/sections/Projects";
import Contact from "./components/sections/Contact";

function App() {
  return (
    <div className={styles.app}>
      <Navbar />
      <main>
        <Hero />
        {/* <About /> */}
        {/* <Skills /> */}
        {/* <Experience /> */}
        {/* <Education /> */}
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
