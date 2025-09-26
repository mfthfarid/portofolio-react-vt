import React from "react";
import styles from "./Projects.module.css";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description:
      "Platform belanja online dengan integrasi pembayaran, manajemen produk, dan dashboard admin.",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop",
    status: "completed",
    github: "#",
    demo: "#",
  },
  {
    id: 2,
    title: "Task Management App",
    description:
      "Aplikasi kolaborasi tim untuk mengatur tugas dengan update real-time dan progress tracking.",
    technologies: ["Vue.js", "Express", "PostgreSQL"],
    image:
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&h=300&fit=crop",
    status: "completed",
    github: "#",
    demo: "#",
  },
  {
    id: 3,
    title: "AI Chat Assistant",
    description:
      "Chatbot pintar dengan Natural Language Processing untuk otomatisasi layanan pelanggan.",
    technologies: ["Python", "TensorFlow", "Flask"],
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&h=300&fit=crop",
    status: "in progress",
    github: "#",
    demo: "#",
  },
];

const Projects = () => {
  return (
    <section className={styles.projectsSection}>
      <h2 className={styles.sectionTitle}>My Project Experience</h2>
      <div className={styles.projectsGrid}>
        {projects.map((project) => (
          <div key={project.id} className={styles.projectCard}>
            <div
              className={styles.cardImage}
              style={{ backgroundImage: `url(${project.image})` }}></div>
            <div className={styles.cardContent}>
              <h3 className={styles.cardTitle}>{project.title}</h3>
              <p className={styles.cardDescription}>{project.description}</p>
              <div className={styles.cardTech}>
                {project.technologies.map((tech, i) => (
                  <span key={i} className={styles.techTag}>
                    {tech}
                  </span>
                ))}
              </div>
              <div className={styles.cardFooter}>
                <span
                  className={`${styles.status} ${
                    project.status === "completed"
                      ? styles.statusCompleted
                      : styles.statusProgress
                  }`}>
                  {project.status}
                </span>
                <div>
                  <a href={project.github} className={styles.btnLink}>
                    Code
                  </a>
                  <a
                    href={project.demo}
                    className={styles.btnLink}
                    style={{ marginLeft: "0.5rem" }}>
                    Demo
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
