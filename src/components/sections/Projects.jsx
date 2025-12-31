import React, { useState, useEffect, useRef } from "react";
import styles from "./Projects.module.css";

// import gambar
import tokoFardaImg from "../../assets/img/toko-farda.png";
import koperasiAnnisaImg from "../../assets/img/koperasi-annisa.png";
import kaspinImg from "../../assets/img/kaspin.png";
import growthly from "../../assets/img/growthly.png";

function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const imageRef = useRef(null);

  const handleClick = (e) => {
    if (!imageRef.current) return;

    const rect = imageRef.current.getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const offsetY = e.clientY - rect.top;

    const xPercent = (offsetX / rect.width) * 100;
    const yPercent = (offsetY / rect.height) * 100;

    imageRef.current.style.transformOrigin = `${xPercent}% ${yPercent}%`;
    setIsZoomed(!isZoomed);
  };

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

  // Close modal when clicking outside or pressing Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };

    if (selectedProject) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";

      return () => {
        document.removeEventListener("keydown", handleEscape);
        document.body.style.overflow = "unset";
      };
    }

    if (!selectedProject) {
      setIsZoomed(false);
    }
  }, [selectedProject]);

  const projects = [
    {
      id: 1,
      title: "Sistem Informasi Kasir Toko Klontong",
      description:
        "Platform kasir online berfitur lengkap dengan integrasi pembayaran, dasbor admin, dan implementasi Power BI.",
      image: tokoFardaImg,
      category: "web",
      tags: ["PHP", "MySQL", "Power BI"],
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
      id: 4,
      title: "Si Kaspin",
      description:
        "Sistem Informasi Kasir Pintar untuk membantu penjual bahan baku bangunan berbasis android.",
      image: kaspinImg,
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
      image: koperasiAnnisaImg,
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
    // {
    //   id: 6,
    //   title: "E-Presensi",
    //   description:
    //     "Sistem presensi yang memiliki fitur area yang bisa digunakan untuk presensi serta memiliki pengajuan izin.",
    //   image: "📚",
    //   category: "mobile",
    //   tags: ["Flutter", "Firebase"],
    //   client: "Dummy",
    //   duration: "2 minggu",
    //   year: "2024",
    //   status: "completed",
    //   features: [
    //     "Restaurant & menu management",
    //     "Real-time order tracking",
    //     "Driver dispatch system",
    //     "Multiple payment options",
    //     "Rating & review system",
    //     "Push notifications",
    //   ],
    //   metrics: {
    //     // restaurants: "200+",
    //     // orders: "10K+",
    //     // drivers: "500+",
    //   },
    //   links: {
    //     github: "https://github.com/example",
    //     // demo: "https://demo.fooddelivery.com",
    //   },
    // },
    // {
    //   id: 7,
    //   title: "Toko oleh-oleh Haji dan Umroh",
    //   description:
    //     "Manajemen toko online dengan fitur lengkap, integrasi pembayaran, dan manajemen inventaris.",
    //   image: "📊",
    //   category: "web",
    //   tags: ["Laravel", "MySQL"],
    //   client: "Tadharus Tours",
    //   duration: "2 bulan",
    //   year: "2025",
    //   status: "in-progress",
    //   features: [
    //     "Multi-platform integration",
    //     "Post scheduling & automation",
    //     "Engagement analytics",
    //     "Competitor tracking",
    //     "Custom reports",
    //     "Team collaboration",
    //   ],
    //   metrics: {
    //     // accounts: "1K+",
    //     // posts: "100K+",
    //     // engagement: "+45%",
    //   },
    //   links: {
    //     live: "https://thadarus.rahayu.it/",
    //     // github: "https://github.com/example/socialdash",
    //   },
    // },
    {
      id: 8,
      title: "Growthly",
      description:
        "Sistem monitoring kesehatan anak untuk mencegah stunting dan meningkatkan kesehatan anak.",
      image: growthly,
      category: "mobile",
      tags: ["React Native", "Node.js & Express"],
      client: "Posyandu",
      duration: "2 bulan",
      year: "2025",
      status: "completed",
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
        github: "https://github.com/example",
      },
    },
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
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyPress={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    setSelectedProject(project);
                  }
                }}>
                {/* Card Image */}
                <div className={styles.cardImage}>
                  {project.image.startsWith("/") ||
                  project.image.startsWith("http") ? (
                    <img src={project.image} alt={project.title} />
                  ) : (
                    <div className={styles.emojiImage}>{project.image}</div>
                  )}
                  <div className={styles.imageOverlay}>
                    <span className={styles.viewDetails}>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                      View Details
                    </span>
                  </div>
                </div>

                {/* Card Header */}
                <div className={styles.cardHeader}>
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

                  {/* Metrics - Only show if metrics exist */}
                  {Object.keys(project.metrics).length > 0 && (
                    <div className={styles.projectMetrics}>
                      {Object.entries(project.metrics).map(([key, value]) => (
                        <div key={key} className={styles.metricItem}>
                          <div className={styles.metricValue}>{value}</div>
                          <div className={styles.metricLabel}>{key}</div>
                        </div>
                      ))}
                    </div>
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
        {/* MODAL - INI BAGIAN MODAL YANG MUNCUL SAAT CARD DIKLIK */}
        {selectedProject && (
          <div
            className={styles.modalOverlay}
            onClick={() => {
              console.log("Closing modal");
              setSelectedProject(null);
            }}>
            <div
              className={styles.imageViewerModal}
              onClick={(e) => e.stopPropagation()}>
              {/* Close Button */}
              <button
                className={styles.modalClose}
                onClick={() => setSelectedProject(null)}
                aria-label="Close">
                ✕
              </button>

              {/* Project Title */}
              <div className={styles.imageViewerTitle}>
                <h2>{selectedProject.title}</h2>
                {/* <span
                  className={`${styles.statusBadge} ${
                    styles[selectedProject.status]
                  }`}>
                  {selectedProject.status === "completed"
                    ? "✓ Completed"
                    : "⏳ In Progress"}
                </span> */}
              </div>

              {/* Large Image Display */}
              <div
                className={`${styles.imageViewerContent} ${
                  isZoomed ? styles.zoomed : ""
                }`}>
                <div className={styles.imageWrapper}>
                  {typeof selectedProject.image === "string" &&
                  (selectedProject.image.startsWith("/") ||
                    selectedProject.image.startsWith("http")) ? (
                    <img
                      ref={imageRef}
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className={`${styles.viewerImage} ${
                        isZoomed ? styles.zoomed : ""
                      }`}
                      onClick={handleClick}
                      style={{ cursor: isZoomed ? "zoom-out" : "zoom-in" }}
                    />
                  ) : typeof selectedProject.image === "string" ? (
                    <div className={styles.viewerEmoji}>
                      {selectedProject.image}
                    </div>
                  ) : (
                    <img
                      ref={imageRef}
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className={`${styles.viewerImage} ${
                        isZoomed ? styles.zoomed : ""
                      }`}
                      onClick={handleClick}
                      style={{ cursor: isZoomed ? "zoom-out" : "zoom-in" }}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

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
