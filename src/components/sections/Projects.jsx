import React, { useState, useEffect } from "react";
import styles from "./Projects.module.css";

function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const projectsSection = document.getElementById("projects");
    if (projectsSection) {
      observer.observe(projectsSection);
    }

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      id: 1,
      title: "Sistem Informasi Kasir Toko Klontong",
      description:
        "Platform belanja online berfitur lengkap dengan integrasi pembayaran, dasbor admin, dan manajemen inventaris waktu nyata.",
      image: "🛒",
      category: "web",
      tags: ["PHP", "MySQL"],
      client: "Toko Farda.",
      duration: "4 bulan",
      year: "2023",
      status: "completed",
      features: [
        "Otentikasi & otorisasi pengguna",
        "Katalog produk dengan pencarian & filter",
        "Sistem keranjang belanja & pembayaran",
        "Pelacakan & riwayat pesanan",
        "Dasbor admin dengan analisis",
      ],
      metrics: {
        // users: "10K+",
        // sales: "$500K+",
        // rating: "4.8/5",
      },
      links: {
        // live: "https://example.com",
        github: "https://github.com/example",
        // demo: "https://demo.example.com",
      },
    },
    {
      id: 2,
      title: "Sistem Informasi Kasir Toko Klontong",
      description:
        "Platform belanja online berfitur lengkap dengan integrasi pembayaran, dasbor admin, dan manajemen inventaris waktu nyata.",
      image: "🛒",
      category: "mobile",
      tags: ["PHP", "Flutter", "MySQL"],
      client: "Toko Farda.",
      duration: "4 bulan",
      year: "2023",
      status: "completed",
      features: [
        "Otentikasi & otorisasi pengguna",
        "Katalog produk dengan pencarian & filter",
        "Sistem keranjang belanja & pembayaran",
        "Pelacakan & riwayat pesanan",
        "Dasbor admin dengan analisis",
      ],
      metrics: {
        // users: "10K+",
        // sales: "$500K+",
        // rating: "4.8/5",
      },
      links: {
        // live: "https://example.com",
        github: "https://github.com/example",
        // demo: "https://demo.example.com",
      },
    },
    {
      id: 3,
      title: "Si Kaspin",
      description:
        "Sistem Informasi Kasir Pintar untuk membantu penjual bahan baku bangunan.",
      image: "🏠",
      category: "web",
      tags: ["Laravel", "MySQL"],
      client: "Toko Bangunan",
      duration: "4 bulan",
      year: "2023",
      status: "completed",
      features: [
        "Appointment scheduling",
        "Video consultation",
        "Prescription management",
        "Health records access",
        "Medication reminders",
        "Insurance integration",
      ],
      metrics: {
        // patients: "20K+",
        // appointments: "100K+",
        // rating: "4.9/5",
      },
      links: {
        live: "https://healthapp.example.com",
        github: "https://healthapp.example.com",
      },
    },
    {
      id: 4,
      title: "Si Kaspin",
      description:
        "Sistem Informasi Kasir Pintar untuk membantu penjual bahan baku bangunan.",
      image: "🏠",
      category: "mobile",
      tags: ["Laravel", "Flutter", "MySQL"],
      client: "Toko Bangunan",
      duration: "4 bulan",
      year: "2023",
      status: "completed",
      features: [
        "Advanced property search",
        "Interactive map view",
        "Virtual 3D tours",
        "Mortgage calculator",
        "Agent profiles & messaging",
        "Favorites & saved searches",
      ],
      metrics: {
        // listings: "5K+",
        // visitors: "50K/mo",
        // inquiries: "1K+/mo",
      },
      links: {
        live: "https://realestate.example.com",
        // demo: "https://demo.realestate.example.com",
        github: "https://github.com/example",
      },
    },
    {
      id: 5,
      title: "Sistem Koperasi Digital",
      description:
        "Sistem pengelolaan internal dan pencatatan koperasi yang didesain untuk memudahkan pengelolaan koperasi.",
      image: "📊",
      category: "web",
      tags: ["Laravel", "MysQL"],
      client: "Koperasi An-Nisa",
      duration: "3 bulan",
      year: "2024",
      status: "completed",
      features: [
        "Drag & drop builder",
        "20+ customizable templates",
        "SEO optimization tools",
        "Custom domain support",
        "Analytics integration",
        "One-click deployment",
      ],
      metrics: {
        // users: "5K+",
        // websites: "15K+",
        // satisfaction: "95%",
      },
      links: {
        live: "https://annisa.click/",
        // demo: "https://demo.portfoliobuilder.com",
      },
    },
    {
      id: 6,
      title: "E-Presensi",
      description:
        "Sistem presensi yang memiliki fitur area yang bisa digunakan untuk presensi serta memiliki pengajuan izin.",
      image: "📚",
      category: "mobile",
      tags: ["Flutter", "Firebase"],
      client: "Dummy",
      duration: "2 minggu",
      year: "2024",
      status: "completed",
      features: [
        "Restaurant & menu management",
        "Real-time order tracking",
        "Driver dispatch system",
        "Multiple payment options",
        "Rating & review system",
        "Push notifications",
      ],
      metrics: {
        // restaurants: "200+",
        // orders: "10K+",
        // drivers: "500+",
      },
      links: {
        github: "https://github.com/example",
        // demo: "https://demo.fooddelivery.com",
      },
    },
    {
      id: 7,
      title: "Toko oleh-oleh Haji dan Umroh",
      description:
        "Manajemen toko online dengan fitur lengkap, integrasi pembayaran, dan manajemen inventaris.",
      image: "📊",
      category: "web",
      tags: ["Laravel", "MySQL"],
      client: "Tadharus Tours",
      duration: "2 bulan",
      year: "2025",
      status: "in-progress",
      features: [
        "Multi-platform integration",
        "Post scheduling & automation",
        "Engagement analytics",
        "Competitor tracking",
        "Custom reports",
        "Team collaboration",
      ],
      metrics: {
        // accounts: "1K+",
        // posts: "100K+",
        // engagement: "+45%",
      },
      links: {
        live: "https://thadarus.rahayu.it/",
        // github: "https://github.com/example/socialdash",
      },
    },
    {
      id: 8,
      title: "Growthly",
      description:
        "Sistem monitoring kesehatan anak untuk mencegah stunting dan meningkatkan kesehatan anak.",
      image: "🏥",
      category: "mobile",
      tags: ["React Native", "Golang"],
      client: "Posyandu",
      duration: "1 bulan",
      year: "2025",
      status: "in-progress",
      features: [
        "Video course hosting",
        "Interactive quizzes",
        "Certificate generation",
        "Progress tracking",
        "Discussion forums",
        "Instructor dashboard",
      ],
      metrics: {
        // students: "15K+",
        // courses: "500+",
        // completion: "78%",
      },
      links: {
        // live: "https://learning.example.com",
        // demo: "https://demo.learning.example.com",
        github: "https://github.com/example",
      },
    },
    // {
    //   id: 9,
    //   title: "Fitness Tracking App",
    //   description:
    //     "Personal fitness tracker with workout plans, nutrition tracking, and progress analytics for health enthusiasts.",
    //   image: "💪",
    //   category: "mobile",
    //   tags: ["Flutter", "Firebase", "HealthKit", "Google Fit"],
    //   client: "Fitness Brand",
    //   duration: "4 months",
    //   year: "2024",
    //   status: "in-progress",
    //   features: [
    //     "Workout logging & plans",
    //     "Nutrition tracking",
    //     "Progress photos",
    //     "Wearable integration",
    //     "Social challenges",
    //     "Personal trainer chat",
    //   ],
    //   metrics: {
    //     users: "8K+",
    //     workouts: "50K+",
    //     retention: "85%",
    //   },
    //   links: {
    //     demo: "https://demo.fitnessapp.com",
    //   },
    // },
  ];

  const categories = [
    { id: "all", name: "All Projects", icon: "📁" },
    { id: "web", name: "Web Apps", icon: "🌐" },
    { id: "mobile", name: "Mobile Apps", icon: "📱" },
  ];

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      activeFilter === "all" || project.category === activeFilter;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="projects"
      className={`${styles.projects} ${isVisible ? styles.visible : ""}`}>
      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>Portfolio Showcase</span>
          <h2 className={styles.sectionTitle}>Projek Saya</h2>
          <div className={styles.sectionDivider}></div>
          <p className={styles.sectionDescription}>
            Kumpulan karya dan proyek terbaru saya. Setiap proyek menampilkan
            beragam keahlian dan teknologi yang telah saya gunakan untuk
            menghasilkan hasil yang luar biasa.
          </p>
        </div>

        {/* Filter & Search */}
        <div className={styles.filterSection}>
          {/* Category Filter */}
          <div className={styles.categoryFilter}>
            {categories.map((category) => (
              <button
                key={category.id}
                className={`${styles.filterBtn} ${
                  activeFilter === category.id ? styles.active : ""
                }`}
                onClick={() => setActiveFilter(category.id)}>
                <span className={styles.filterIcon}>{category.icon}</span>
                <span>{category.name}</span>
                <span className={styles.filterCount}>
                  {category.id === "all"
                    ? projects.length
                    : projects.filter((p) => p.category === category.id).length}
                </span>
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className={styles.searchBar}>
            <svg
              className={styles.searchIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search projects, technologies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
            {searchQuery && (
              <button
                className={styles.clearBtn}
                onClick={() => setSearchQuery("")}>
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Projects Grid */}
        <div className={styles.projectsGrid}>
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className={styles.projectCard}
                style={{ animationDelay: `${index * 0.1}s` }}>
                {/* Card Header */}
                <div className={styles.cardHeader}>
                  <div className={styles.projectIcon}>{project.image}</div>
                  <div className={styles.projectStatus}>
                    <span
                      className={`${styles.statusBadge} ${
                        styles[project.status]
                      }`}>
                      {project.status === "completed"
                        ? "✓ Completed"
                        : "⏳ In Progress"}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className={styles.cardContent}>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.projectDescription}>
                    {project.description}
                  </p>

                  {/* Project Meta */}
                  <div className={styles.projectMeta}>
                    <span className={styles.metaItem}>
                      <span className={styles.metaIcon}>👤</span>
                      {project.client}
                    </span>
                    <span className={styles.metaItem}>
                      <span className={styles.metaIcon}>⏱️</span>
                      {project.duration}
                    </span>
                    <span className={styles.metaItem}>
                      <span className={styles.metaIcon}>📅</span>
                      {project.year}
                    </span>
                  </div>

                  {/* Technologies */}
                  <div className={styles.techStack}>
                    {project.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className={styles.techTag}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Metrics */}
                  <div className={styles.projectMetrics}>
                    {Object.entries(project.metrics).map(([key, value]) => (
                      <div key={key} className={styles.metricItem}>
                        <div className={styles.metricValue}>{value}</div>
                        <div className={styles.metricLabel}>{key}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer */}
                <div className={styles.cardFooter}>
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.projectLink}>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                      Live Site
                    </a>
                  )}
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.projectLink}>
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                      GitHub
                    </a>
                  )}
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.projectLink}>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor">
                        <polygon
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          points="5 3 19 12 5 21 5 3"
                        />
                      </svg>
                      Demo
                    </a>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className={styles.noResults}>
              <div className={styles.noResultsIcon}>🔍</div>
              <h3>No projects found</h3>
              <p>Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>

        {/* Project Stats */}
        <div className={styles.projectStats}>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>{projects.length}</div>
            <div className={styles.statLabel}>Total Projects</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>
              {projects.filter((p) => p.status === "completed").length}
            </div>
            <div className={styles.statLabel}>Completed</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>
              {projects.filter((p) => p.category === "web").length}
            </div>
            <div className={styles.statLabel}>Web Apps</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>
              {projects.filter((p) => p.category === "mobile").length}
            </div>
            <div className={styles.statLabel}>Mobile Apps</div>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className={styles.bgElements}>
        <div className={styles.bgShape1}></div>
        <div className={styles.bgShape2}></div>
        <div className={styles.bgDots}></div>
      </div>
    </section>
  );
}

export default Projects;
