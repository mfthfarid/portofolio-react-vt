import React, { useState, useEffect } from "react";
import styles from "./About.module.css";

function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      observer.observe(aboutSection);
    }

    return () => observer.disconnect();
  }, []);

  const skills = [
    { name: "Laravel", level: 85, icon: "🔺" },
    { name: "Flutter", level: 80, icon: "💙" },
    { name: "React Native", level: 82, icon: "⚛️" },
    { name: "React + Vite", level: 85, icon: "⚡" },
    { name: "Node.js", level: 80, icon: "🟢" },
    { name: "MySQL", level: 83, icon: "🗄️" },
    { name: "WordPress", level: 78, icon: "📰" },
    { name: "HTML & CSS", level: 90, icon: "🎨" },
  ];

  const stats = [
    { number: "50+", label: "Projects Completed" },
    { number: "3+", label: "Years Experience" },
    { number: "100%", label: "Client Satisfaction" },
    { number: "24/7", label: "Support Available" },
  ];

  return (
    <section
      id="about"
      className={`${styles.about} ${isVisible ? styles.visible : ""}`}>
      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>Get to know me</span>
          <h2 className={styles.sectionTitle}>About Me</h2>
          <div className={styles.sectionDivider}></div>
        </div>

        {/* Main Content */}
        <div className={styles.aboutContent}>
          {/* Left Side - Text Content */}
          <div className={styles.aboutText}>
            <div className={styles.textContent}>
              <h3 className={styles.aboutHeading}>
                Passionate Developer & Creative Problem Solver
              </h3>
              <p className={styles.aboutDescription}>
                Saya adalah seorang developer yang memiliki ketertarikan besar
                pada dunia teknologi dan pengembangan perangkat lunak. Saya
                percaya bahwa setiap solusi digital harus memberikan nilai nyata
                bagi penggunanya, sehingga saya selalu berusaha menulis kode
                yang bersih, efisien, dan mudah dipahami. Dengan semangat
                belajar yang tinggi, saya terbiasa mengikuti perkembangan
                teknologi terbaru untuk terus meningkatkan kualitas hasil kerja
                saya.
              </p>
              <p className={styles.aboutDescription}>
                Selain kemampuan teknis, saya juga menekankan pentingnya
                kolaborasi dan komunikasi yang baik dalam sebuah tim. Bagi saya,
                proses membangun aplikasi bukan hanya soal menulis baris kode,
                tetapi juga bagaimana menghadirkan ide, berdiskusi, dan
                menciptakan produk yang dapat memberikan dampak positif.
              </p>

              {/* Key Points */}
              {/* <div className={styles.keyPoints}>
                <div className={styles.keyPoint}>
                  <div className={styles.keyPointIcon}>🚀</div>
                  <div className={styles.keyPointText}>
                    <h4>Performance Focused</h4>
                    <p>
                      Optimized solutions for lightning-fast user experiences
                    </p>
                  </div>
                </div>
                <div className={styles.keyPoint}>
                  <div className={styles.keyPointIcon}>💡</div>
                  <div className={styles.keyPointText}>
                    <h4>Creative Solutions</h4>
                    <p>Innovative approaches to complex technical challenges</p>
                  </div>
                </div>
                <div className={styles.keyPoint}>
                  <div className={styles.keyPointIcon}>🤝</div>
                  <div className={styles.keyPointText}>
                    <h4>Collaborative</h4>
                    <p>Strong communication and teamwork skills</p>
                  </div>
                </div>
              </div> */}

              {/* Download Resume Button */}
              {/* <div className={styles.resumeSection}>
                <button className={styles.resumeBtn}>
                  <svg
                    className={styles.resumeIcon}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  Download Resume
                </button>
              </div> */}
            </div>
          </div>

          {/* Right Side - Skills & Stats */}
          <div className={styles.aboutVisuals}>
            {/* Profile Image Placeholder */}
            <div className={styles.profileSection}>
              <div className={styles.profileImage}>
                <div className={styles.profilePlaceholder}>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    {/* <img src="../assets/img/powerrangers.png" alt="" /> */}
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
                <div className={styles.profileGlow}></div>
              </div>
            </div>

            {/* Skills Section */}
            <div className={styles.skillsSection}>
              <h4 className={styles.skillsTitle}>Technical Skills</h4>
              <div className={styles.skillsList}>
                {skills.map((skill, index) => (
                  <div
                    key={skill.name}
                    className={styles.skillItem}
                    style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className={styles.skillHeader}>
                      <span className={styles.skillIcon}>{skill.icon}</span>
                      <span className={styles.skillName}>{skill.name}</span>
                      <span className={styles.skillPercent}>
                        {skill.level}%
                      </span>
                    </div>
                    <div className={styles.skillBar}>
                      <div
                        className={styles.skillProgress}
                        style={{ "--skill-width": `${skill.level}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats Section */}
            {/* <div className={styles.statsSection}>
              <div className={styles.statsGrid}>
                {stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className={styles.statItem}
                    style={{ animationDelay: `${index * 0.15}s` }}>
                    <div className={styles.statNumber}>{stat.number}</div>
                    <div className={styles.statLabel}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div> */}
          </div>
        </div>
      </div>

      {/* Background Decorations */}
      <div className={styles.bgDecorations}>
        <div className={styles.bgShape1}></div>
        <div className={styles.bgShape2}></div>
        <div className={styles.bgShape3}></div>
      </div>
    </section>
  );
}

export default About;
