import React, { useState, useEffect } from "react";
import styles from "./Education.module.css";

function Education() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState("formal");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const educationSection = document.getElementById("education");
    if (educationSection) {
      observer.observe(educationSection);
    }

    return () => observer.disconnect();
  }, []);

  const formalEducation = [
    {
      degree: "SMA",
      institution: "SMA Negeri 1 Jember",
      location: "Jember, East Java",
      period: "2015 - 2018",
      gpa: "92.5/100",
      status: "Outstanding Graduate",
      description: "",
      achievements: [
        // "Silver Medal in Provincial Mathematics Olympiad",
        // "Best Graduate in Computer Science",
        // "Leader of School Programming Club",
        // "National Science Competition Finalist",
      ],
      coursework: ["Mikrotik", "Crimping", "Rakit PC"],
      icon: "🏫",
      color: "#10b981",
    },
    {
      degree: "Kuliah",
      institution: "Politeknik Negeri Jember",
      location: "Jember, Jawa Timur",
      period: "2022 - 2025",
      gpa: "3.75/4.00",
      status: "Graduated Magna Cum Laude",
      description: "",
      achievements: [
        // "Dean's List for 6 consecutive semesters",
        // "Winner of National Programming Contest 2021",
        // "President of Computer Science Student Association",
        // "Published research paper on Web Performance Optimization",
      ],
      coursework: [
        "Data Structures & Algorithms",
        "Web Development",
        "Database Systems",
        "Software Engineering",
        "Computer Networks",
        "Mobile Development",
      ],
      icon: "🎓",
      color: "#667eea",
    },
  ];

  const onlineCourses = [
    {
      title: "The Complete React Developer Course",
      platform: "Udemy",
      instructor: "Andrew Mead",
      duration: "40+ hours",
      completed: "2023",
      skills: ["React", "Redux", "React Router", "Firebase"],
      certificate: "UC-123456789",
      rating: 5,
      icon: "⚛️",
    },
    {
      title: "Node.js - The Complete Guide",
      platform: "Udemy",
      instructor: "Maximilian Schwarzmüller",
      duration: "35+ hours",
      completed: "2023",
      skills: ["Node.js", "Express", "MongoDB", "REST APIs"],
      certificate: "UC-987654321",
      rating: 5,
      icon: "🟢",
    },
    {
      title: "Advanced CSS and Sass",
      platform: "Udemy",
      instructor: "Jonas Schmedtmann",
      duration: "28+ hours",
      completed: "2022",
      skills: ["Advanced CSS", "Sass", "Responsive Design", "Animations"],
      certificate: "UC-456789123",
      rating: 5,
      icon: "🎨",
    },
    {
      title: "JavaScript Algorithms and Data Structures",
      platform: "FreeCodeCamp",
      instructor: "FreeCodeCamp Team",
      duration: "300+ hours",
      completed: "2022",
      skills: [
        "JavaScript",
        "Algorithms",
        "Data Structures",
        "Problem Solving",
      ],
      certificate: "FCC-JS-2022",
      rating: 5,
      icon: "📜",
    },
    {
      title: "AWS Cloud Practitioner",
      platform: "AWS Training",
      instructor: "Amazon Web Services",
      duration: "20+ hours",
      completed: "2023",
      skills: ["AWS Services", "Cloud Computing", "Security", "Pricing"],
      certificate: "AWS-CP-2023",
      rating: 5,
      icon: "☁️",
    },
    {
      title: "Full Stack Web Development Bootcamp",
      platform: "The Odin Project",
      instructor: "Open Source Community",
      duration: "1000+ hours",
      completed: "2021",
      skills: ["HTML", "CSS", "JavaScript", "Ruby", "Rails", "Git"],
      certificate: "TOP-FULLSTACK-2021",
      rating: 5,
      icon: "💻",
    },
  ];

  const workshops = [
    {
      name: "React Native Mobile Development Workshop",
      organizer: "Google Developer Community",
      date: "March 2023",
      duration: "2 days",
      location: "Jakarta",
      type: "Workshop",
    },
    {
      name: "GraphQL & Apollo Client Masterclass",
      organizer: "Tech Meetup Jakarta",
      date: "January 2023",
      duration: "1 day",
      location: "Online",
      type: "Masterclass",
    },
    {
      name: "Docker & Kubernetes for Developers",
      organizer: "DevOps Indonesia",
      date: "November 2022",
      duration: "3 days",
      location: "Surabaya",
      type: "Workshop",
    },
    {
      name: "UI/UX Design Principles for Developers",
      organizer: "Design Community ID",
      date: "September 2022",
      duration: "1 day",
      location: "Online",
      type: "Seminar",
    },
  ];

  return (
    <section
      id="education"
      className={`${styles.education} ${isVisible ? styles.visible : ""}`}>
      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>Academic Journey</span>
          <h2 className={styles.sectionTitle}>Pendidikan</h2>
          <div className={styles.sectionDivider}></div>
          {/* <p className={styles.sectionDescription}>
            My continuous learning journey through formal education, online
            courses, and professional development
          </p> */}
        </div>

        {/* Tab Navigation */}
        <div className={styles.tabNavigation}>
          <button
            className={`${styles.tabBtn} ${
              activeTab === "formal" ? styles.active : ""
            }`}
            onClick={() => setActiveTab("formal")}>
            <span className={styles.tabIcon}>🎓</span>
            Formal Education
          </button>
          <button
            className={`${styles.tabBtn} ${
              activeTab === "online" ? styles.active : ""
            }`}
            onClick={() => setActiveTab("online")}>
            <span className={styles.tabIcon}>💻</span>
            Online Courses
          </button>
          <button
            className={`${styles.tabBtn} ${
              activeTab === "workshops" ? styles.active : ""
            }`}
            onClick={() => setActiveTab("workshops")}>
            <span className={styles.tabIcon}>🛠️</span>
            Workshops
          </button>
        </div>

        {/* Tab Content */}
        <div className={styles.tabContent}>
          {/* Formal Education */}
          {activeTab === "formal" && (
            <div className={styles.formalEducation}>
              <div className={styles.timeline}>
                {formalEducation.map((edu, index) => (
                  <div
                    key={index}
                    className={styles.timelineItem}
                    style={{ animationDelay: `${index * 0.2}s` }}>
                    <div
                      className={styles.timelineIcon}
                      style={{ backgroundColor: edu.color }}>
                      {edu.icon}
                    </div>
                    <div className={styles.timelineContent}>
                      <div className={styles.educationCard}>
                        <div className={styles.educationHeader}>
                          <h3 className={styles.degree}>{edu.degree}</h3>
                          <span className={styles.period}>{edu.period}</span>
                        </div>
                        <div className={styles.institutionInfo}>
                          <h4 className={styles.institution}>
                            {edu.institution}
                          </h4>
                          <span className={styles.location}>
                            📍 {edu.location}
                          </span>
                        </div>
                        <div className={styles.academicInfo}>
                          <div className={styles.gpa}>
                            <span className={styles.gpaLabel}>GPA:</span>
                            <span className={styles.gpaValue}>{edu.gpa}</span>
                          </div>
                          <div className={styles.status}>{edu.status}</div>
                        </div>
                        <p className={styles.description}>{edu.description}</p>

                        <div className={styles.achievements}>
                          <h5>Key Achievements:</h5>
                          <ul>
                            {edu.achievements.map((achievement, achIndex) => (
                              <li key={achIndex}>{achievement}</li>
                            ))}
                          </ul>
                        </div>

                        <div className={styles.coursework}>
                          <h5>Relevant Coursework:</h5>
                          <div className={styles.courseTags}>
                            {edu.coursework.map((course, courseIndex) => (
                              <span
                                key={courseIndex}
                                className={styles.courseTag}>
                                {course}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Online Courses */}
          {activeTab === "online" && (
            <div className={styles.onlineEducation}>
              <div className={styles.coursesGrid}>
                {onlineCourses.map((course, index) => (
                  <div
                    key={index}
                    className={styles.courseCard}
                    style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className={styles.courseIcon}>{course.icon}</div>
                    <div className={styles.courseContent}>
                      <h4 className={styles.courseTitle}>{course.title}</h4>
                      <div className={styles.courseInfo}>
                        <span className={styles.platform}>
                          {course.platform}
                        </span>
                        <span className={styles.instructor}>
                          by {course.instructor}
                        </span>
                      </div>
                      <div className={styles.courseMeta}>
                        <span className={styles.duration}>
                          ⏱️ {course.duration}
                        </span>
                        <span className={styles.completed}>
                          ✅ {course.completed}
                        </span>
                        <div className={styles.rating}>
                          {"⭐".repeat(course.rating)}
                        </div>
                      </div>
                      <div className={styles.courseSkills}>
                        {course.skills.map((skill, skillIndex) => (
                          <span key={skillIndex} className={styles.skillTag}>
                            {skill}
                          </span>
                        ))}
                      </div>
                      <div className={styles.certificate}>
                        🏆 Certificate: {course.certificate}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Workshops */}
          {activeTab === "workshops" && (
            <div className={styles.workshopsSection}>
              <div className={styles.workshopsGrid}>
                {workshops.map((workshop, index) => (
                  <div
                    key={index}
                    className={styles.workshopCard}
                    style={{ animationDelay: `${index * 0.15}s` }}>
                    <div className={styles.workshopHeader}>
                      <div className={styles.workshopType}>{workshop.type}</div>
                      <div className={styles.workshopDate}>{workshop.date}</div>
                    </div>
                    <h4 className={styles.workshopName}>{workshop.name}</h4>
                    <div className={styles.workshopDetails}>
                      <span className={styles.organizer}>
                        🏢 {workshop.organizer}
                      </span>
                      <span className={styles.workshopDuration}>
                        ⏱️ {workshop.duration}
                      </span>
                      <span className={styles.workshopLocation}>
                        📍 {workshop.location}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Learning Statistics */}
        <div className={styles.learningStats}>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>4+</div>
            <div className={styles.statLabel}>Years of Study</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>15+</div>
            <div className={styles.statLabel}>Online Courses</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>10+</div>
            <div className={styles.statLabel}>Certifications</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>8+</div>
            <div className={styles.statLabel}>Workshops Attended</div>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className={styles.bgElements}>
        <div className={styles.bgBook}></div>
        <div className={styles.bgPencil}></div>
        <div className={styles.bgGradient}></div>
      </div>
    </section>
  );
}

export default Education;
