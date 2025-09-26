import React, { useState, useEffect } from "react";
import styles from "./Skills.module.css";

function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState("frontend");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const skillsSection = document.getElementById("skills");
    if (skillsSection) {
      observer.observe(skillsSection);
    }

    return () => observer.disconnect();
  }, []);

  const skillCategories = {
    frontend: {
      title: "Frontend Development",
      icon: "🎨",
      skills: [
        {
          name: "React.js",
          level: 90,
          icon: "⚛️",
          description: "Building interactive UIs with hooks and context",
        },
        {
          name: "JavaScript ES6+",
          level: 88,
          icon: "📜",
          description: "Modern JS features and best practices",
        },
        {
          name: "TypeScript",
          level: 75,
          icon: "📘",
          description: "Type-safe JavaScript development",
        },
        {
          name: "CSS3/Sass",
          level: 85,
          icon: "🎨",
          description: "Responsive design and animations",
        },
        {
          name: "HTML5",
          level: 92,
          icon: "🌐",
          description: "Semantic markup and accessibility",
        },
        {
          name: "Next.js",
          level: 80,
          icon: "▲",
          description: "Server-side rendering and optimization",
        },
      ],
    },
    backend: {
      title: "Backend Development",
      icon: "⚙️",
      skills: [
        {
          name: "Node.js",
          level: 82,
          icon: "🟢",
          description: "Server-side JavaScript runtime",
        },
        {
          name: "Express.js",
          level: 78,
          icon: "🚂",
          description: "Web application framework",
        },
        {
          name: "MongoDB",
          level: 75,
          icon: "🍃",
          description: "NoSQL database management",
        },
        {
          name: "PostgreSQL",
          level: 70,
          icon: "🐘",
          description: "Relational database design",
        },
        {
          name: "RESTful APIs",
          level: 85,
          icon: "🔌",
          description: "API design and implementation",
        },
        {
          name: "GraphQL",
          level: 65,
          icon: "📊",
          description: "Query language for APIs",
        },
      ],
    },
    tools: {
      title: "Tools & Technologies",
      icon: "🛠️",
      skills: [
        {
          name: "Git/GitHub",
          level: 88,
          icon: "📚",
          description: "Version control and collaboration",
        },
        {
          name: "Docker",
          level: 72,
          icon: "🐳",
          description: "Containerization and deployment",
        },
        {
          name: "AWS",
          level: 68,
          icon: "☁️",
          description: "Cloud services and hosting",
        },
        {
          name: "Webpack",
          level: 70,
          icon: "📦",
          description: "Module bundling and optimization",
        },
        {
          name: "Jest",
          level: 75,
          icon: "🧪",
          description: "JavaScript testing framework",
        },
        {
          name: "Figma",
          level: 80,
          icon: "🎯",
          description: "UI/UX design and prototyping",
        },
      ],
    },
  };

  const certifications = [
    {
      name: "React Developer Certificate",
      issuer: "Meta",
      year: "2023",
      icon: "⚛️",
    },
    {
      name: "JavaScript Algorithms",
      issuer: "FreeCodeCamp",
      year: "2022",
      icon: "📜",
    },
    {
      name: "AWS Cloud Practitioner",
      issuer: "Amazon",
      year: "2023",
      icon: "☁️",
    },
    {
      name: "Full Stack Web Development",
      issuer: "The Odin Project",
      year: "2022",
      icon: "🎓",
    },
  ];

  return (
    <section
      id="skills"
      className={`${styles.skills} ${isVisible ? styles.visible : ""}`}>
      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>What I can do</span>
          <h2 className={styles.sectionTitle}>Skills</h2>
          <div className={styles.sectionDivider}></div>
          <p className={styles.sectionDescription}>
            Gambaran tentang keterampilan teknis dan kemampuan saya
          </p>
        </div>

        {/* Skills Categories */}
        <div className={styles.skillsContent}>
          {/* Category Navigation */}
          <div className={styles.categoryNav}>
            {Object.entries(skillCategories).map(([key, category]) => (
              <button
                key={key}
                className={`${styles.categoryBtn} ${
                  activeCategory === key ? styles.active : ""
                }`}
                onClick={() => setActiveCategory(key)}>
                <span className={styles.categoryIcon}>{category.icon}</span>
                <span className={styles.categoryTitle}>{category.title}</span>
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <div className={styles.skillsGrid}>
            {skillCategories[activeCategory].skills.map((skill, index) => (
              <div
                key={skill.name}
                className={styles.skillCard}
                style={{ animationDelay: `${index * 0.1}s` }}>
                <div className={styles.skillIcon}>{skill.icon}</div>
                <div className={styles.skillInfo}>
                  <div className={styles.skillHeader}>
                    <h4 className={styles.skillName}>{skill.name}</h4>
                    <span className={styles.skillLevel}>{skill.level}%</span>
                  </div>
                  <p className={styles.skillDescription}>{skill.description}</p>
                  <div className={styles.skillBar}>
                    <div
                      className={styles.skillProgress}
                      style={{ "--skill-width": `${skill.level}%` }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Section */}
        {/* <div className={styles.certificationsSection}>
          <h3 className={styles.certificationsTitle}>
            Certifications & Achievements
          </h3>
          <div className={styles.certificationsGrid}>
            {certifications.map((cert, index) => (
              <div
                key={cert.name}
                className={styles.certCard}
                style={{ animationDelay: `${index * 0.15}s` }}>
                <div className={styles.certIcon}>{cert.icon}</div>
                <div className={styles.certInfo}>
                  <h4 className={styles.certName}>{cert.name}</h4>
                  <p className={styles.certIssuer}>{cert.issuer}</p>
                  <span className={styles.certYear}>{cert.year}</span>
                </div>
                <div className={styles.certBadge}>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div> */}

        {/* Skills Summary */}
        <div className={styles.skillsSummary}>
          <div className={styles.summaryCard}>
            <div className={styles.summaryIcon}>📈</div>
            <div className={styles.summaryContent}>
              <h4>Continuous Learning</h4>
              <p>
                Always staying updated with the latest technologies and best
                practices in web development
              </p>
            </div>
          </div>
          <div className={styles.summaryCard}>
            <div className={styles.summaryIcon}>🚀</div>
            <div className={styles.summaryContent}>
              <h4>Performance Focused</h4>
              <p>
                Optimizing applications for speed, SEO, and exceptional user
                experience
              </p>
            </div>
          </div>
          <div className={styles.summaryCard}>
            <div className={styles.summaryIcon}>🔧</div>
            <div className={styles.summaryContent}>
              <h4>Problem Solver</h4>
              <p>
                Breaking down complex problems into manageable solutions with
                clean, maintainable code
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className={styles.bgElements}>
        <div className={styles.bgCircle1}></div>
        <div className={styles.bgCircle2}></div>
        <div className={styles.bgWave}></div>
      </div>
    </section>
  );
}

export default Skills;
