import React, { useState, useEffect } from "react";
import styles from "./Experience.module.css";

function Experience() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeExperience, setActiveExperience] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const experienceSection = document.getElementById("experience");
    if (experienceSection) {
      observer.observe(experienceSection);
    }

    return () => observer.disconnect();
  }, []);

  const experiences = [
    {
      title: "Sistem Manajemen Anggota (Full Stack Development)",
      company: "Biru Indonesia Creative",
      period: "Agustus 2024 - Desember 2024",
      location: "Malang, Indonesia",
      type: "Full-time",
      description:
        "Mengembangkan dan memelihara sistem manajemen anggota berbasis full stack menggunakan Laravel. Bertanggung jawab atas logika sisi server sekaligus antarmuka pengguna agar integrasi berjalan lancar.",
      achievements: [
        "Membangun panel anggota terintegrasi untuk mengelola data pengguna, role, dan izin akses",
        "Mengoptimalkan query backend sehingga waktu respons berkurang hingga 35%",
        "Mengimplementasikan sistem autentikasi dan otorisasi yang meningkatkan keamanan aplikasi",
        "Merancang API untuk menghubungkan frontend dan backend secara efisien",
      ],
      technologies: ["Laravel", "MySQL"],
      icon: "💼",
    },
    // {
    //   title: "Frontend Developer",
    //   company: "Digital Solutions Ltd.",
    //   period: "Jun 2021 - Dec 2022",
    //   location: "Jakarta, Indonesia",
    //   type: "Full-time",
    //   description:
    //     "Developed responsive web applications using modern frontend technologies. Collaborated with design team to implement pixel-perfect UI components and user experiences.",
    //   achievements: [
    //     "Built 20+ responsive web applications from scratch",
    //     "Collaborated with UX/UI team to improve user satisfaction by 35%",
    //     "Implemented real-time features using WebSocket technology",
    //     "Reduced bundle size by 30% through optimization techniques",
    //   ],
    //   technologies: ["React", "JavaScript", "CSS3", "Node.js", "MongoDB"],
    //   icon: "🚀",
    // },
    // {
    //   title: "Junior Web Developer",
    //   company: "StartupHub Indonesia",
    //   period: "Mar 2020 - May 2021",
    //   location: "Surabaya, Indonesia",
    //   type: "Full-time",
    //   description:
    //     "Started my professional journey building websites and web applications. Gained experience in full-stack development and learned industry best practices.",
    //   achievements: [
    //     "Contributed to 10+ client projects with 100% on-time delivery",
    //     "Learned and implemented modern web development practices",
    //     "Created reusable component library used across projects",
    //     "Achieved 95% client satisfaction rating",
    //   ],
    //   technologies: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
    //   icon: "🌱",
    // },
  ];

  const freelanceProjects = [
    {
      name: "E-commerce Platform",
      client: "Fashion Retailer",
      duration: "3 months",
      description: "Built complete online store with payment integration",
      tech: ["React", "Stripe", "Node.js"],
    },
    {
      name: "Portfolio Website",
      client: "Photography Studio",
      duration: "1 month",
      description: "Created stunning portfolio with image galleries",
      tech: ["Next.js", "Sanity CMS", "Vercel"],
    },
    {
      name: "Dashboard Analytics",
      client: "Marketing Agency",
      duration: "2 months",
      description: "Developed real-time analytics dashboard",
      tech: ["React", "D3.js", "Firebase"],
    },
  ];

  return (
    <section
      id="experience"
      className={`${styles.experience} ${isVisible ? styles.visible : ""}`}>
      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>My Journey</span>
          <h2 className={styles.sectionTitle}>Pengalaman Kerja</h2>
          <div className={styles.sectionDivider}></div>
          {/* <p className={styles.sectionDescription}>
            Garis waktu pertumbuhan profesional dan pencapaian utama saya dalam pengembangan web
          </p> */}
        </div>

        {/* Experience Content */}
        <div className={styles.experienceContent}>
          {/* Timeline Navigation */}
          <div className={styles.timelineNav}>
            {experiences.map((exp, index) => (
              <button
                key={index}
                className={`${styles.timelineBtn} ${
                  activeExperience === index ? styles.active : ""
                }`}
                onClick={() => setActiveExperience(index)}>
                <div className={styles.timelineIcon}>{exp.icon}</div>
                <div className={styles.timelineInfo}>
                  <span className={styles.timelineCompany}>{exp.company}</span>
                  <span className={styles.timelinePeriod}>{exp.period}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Experience Details */}
          <div className={styles.experienceDetails}>
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`${styles.experienceCard} ${
                  activeExperience === index ? styles.active : ""
                }`}>
                <div className={styles.experienceHeader}>
                  <div className={styles.experienceTitle}>
                    <h3>{exp.title}</h3>
                    <div className={styles.experienceMeta}>
                      <span className={styles.company}>{exp.company}</span>
                      <span className={styles.period}>{exp.period}</span>
                      <span className={styles.location}>📍 {exp.location}</span>
                      <span className={styles.type}>{exp.type}</span>
                    </div>
                  </div>
                </div>

                <div className={styles.experienceContent}>
                  <p className={styles.experienceDescription}>
                    {exp.description}
                  </p>

                  <div className={styles.achievements}>
                    <h4>Key Achievements:</h4>
                    <ul>
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex}>{achievement}</li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.technologies}>
                    <h4>Technologies Used:</h4>
                    <div className={styles.techTags}>
                      {exp.technologies.map((tech, techIndex) => (
                        <span key={techIndex} className={styles.techTag}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Freelance Projects */}
        {/* <div className={styles.freelanceSection}>
          <h3 className={styles.freelanceTitle}>Recent Freelance Projects</h3>
          <div className={styles.projectsGrid}>
            {freelanceProjects.map((project, index) => (
              <div
                key={project.name}
                className={styles.projectCard}
                style={{ animationDelay: `${index * 0.1}s` }}>
                <div className={styles.projectHeader}>
                  <h4 className={styles.projectName}>{project.name}</h4>
                  <span className={styles.projectDuration}>
                    {project.duration}
                  </span>
                </div>
                <p className={styles.projectClient}>{project.client}</p>
                <p className={styles.projectDescription}>
                  {project.description}
                </p>
                <div className={styles.projectTech}>
                  {project.tech.map((tech, techIndex) => (
                    <span key={techIndex} className={styles.projectTechTag}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div> */}

        {/* Career Stats */}
        {/* <div className={styles.careerStats}>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>3+</div>
            <div className={styles.statLabel}>Years Experience</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>50+</div>
            <div className={styles.statLabel}>Projects Completed</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>15+</div>
            <div className={styles.statLabel}>Satisfied Clients</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>100%</div>
            <div className={styles.statLabel}>On-time Delivery</div>
          </div>
        </div> */}
      </div>

      {/* Background Elements */}
      <div className={styles.bgElements}>
        <div className={styles.bgGrid}></div>
        <div className={styles.bgCircle}></div>
      </div>
    </section>
  );
}

export default Experience;
