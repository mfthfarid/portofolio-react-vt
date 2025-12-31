import React, { useState, useEffect } from "react";
import styles from "./Contact.module.css";

function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    phone: "",
    company: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const contactSection = document.getElementById("contact");
    if (contactSection) {
      observer.observe(contactSection);
    }

    return () => observer.disconnect();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulasi pengiriman form
    try {
      // Di sini Anda bisa menambahkan logic untuk mengirim data ke backend
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        phone: "",
        company: "",
      });
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(""), 5000);
    }
  };

  const contactInfo = [
    {
      icon: "📧",
      title: "Email",
      value: "miftahfarid1805@gmail.com",
      link: "mailto:miftahfarid1805@gmail.com",
      description: "Kirim saya email kapanpun",
    },
    {
      icon: "📱",
      title: "WhatsApp",
      value: "+62 823-3493-5450",
      link: "whatsapp:+6282334935450",
      description: "Kirim saya pesan kapanpun",
    },
    {
      icon: "📍",
      title: "Lokasi",
      value: "Probolinggo, Jawa Timur, Indonesia",
      link: "https://maps.app.goo.gl/36Q6ZRJQmqarPpRe8",
      description: "Bersedia untuk bekerja jarak jauh",
    },
    // {
    //   icon: "💬",
    //   title: "Response Time",
    //   value: "< 24 hours",
    //   description: "I reply to all messages quickly",
    // },
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: "💼",
      url: "https://www.linkedin.com/in/miftah-farid-gunawan/",
      color: "#0077B5",
      description: "Professional network",
    },
    {
      name: "GitHub",
      icon: "💻",
      url: "https://github.com/mfthfarid",
      color: "#333",
      description: "Code repositories",
    },
    // {
    //   name: "Twitter",
    //   icon: "🐦",
    //   url: "https://twitter.com/johndoe",
    //   color: "#1DA1F2",
    //   description: "Latest updates",
    // },
    // {
    //   name: "Instagram",
    //   icon: "📸",
    //   url: "https://instagram.com/johndoe",
    //   color: "#E4405F",
    //   description: "Behind the scenes",
    // },
    // {
    //   name: "WhatsApp",
    //   icon: "💚",
    //   url: "https://wa.me/6281234567890",
    //   color: "#25D366",
    //   description: "Quick chat",
    // },
    // {
    //   name: "Telegram",
    //   icon: "✈️",
    //   url: "https://t.me/johndoe",
    //   color: "#0088CC",
    //   description: "Instant messaging",
    // },
  ];

  const faqs = [
    {
      question: "How quickly do you respond to messages?",
      answer:
        "I typically respond within 24 hours during weekdays. For urgent matters, feel free to call me directly.",
    },
    {
      question: "Do you work on weekends?",
      answer:
        "I prefer to keep weekends for rest, but I can make exceptions for urgent projects or deadlines.",
    },
    {
      question: "What are your consultation rates?",
      answer:
        "My consultation rates vary depending on the project scope and timeline. Contact me for a personalized quote.",
    },
    {
      question: "Do you work with international clients?",
      answer:
        "Absolutely! I work with clients from all over the world and am comfortable with different time zones.",
    },
  ];

  return (
    <section
      id="contact"
      className={`${styles.contact} ${isVisible ? styles.visible : ""}`}>
      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          {/* <span className={styles.sectionLabel}>Get In Touch</span> */}
          <h2 className={styles.sectionTitle}>Kontak Saya</h2>
          <div className={styles.sectionDivider}></div>
          <p className={styles.sectionDescription}>
            {/* Have a project in mind or just want to chat? I'd love to hear from
            you. Let's discuss how we can work together to bring your ideas to
            life. */}
          </p>
        </div>

        <div className={styles.contactContent}>
          {/* Contact Form */}
          {/* <div className={styles.contactForm}>
            <div className={styles.formHeader}>
              <h3>Kirim saya pesan</h3>
              <p>
                Isi formulir di bawah ini dan saya akan menghubungi Anda
                sesegera mungkin.
              </p>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="name" className={styles.label}>
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className={styles.input}
                    placeholder="Nama Lengkap Anda"
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="email" className={styles.label}>
                    Alamat Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className={styles.input}
                    placeholder="anda@email.com"
                  />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="phone" className={styles.label}>
                    Nomer HP
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={styles.input}
                    placeholder="+62 812-****-****"
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="company" className={styles.label}>
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className={styles.input}
                    placeholder="Your company name"
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="subject" className={styles.label}>
                  Subject *
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className={styles.select}>
                  <option value="">Select a subject</option>
                  <option value="web-development">
                    Web Development Project
                  </option>
                  <option value="consultation">Consultation</option>
                  <option value="freelance">Freelance Work</option>
                  <option value="collaboration">Collaboration</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message" className={styles.label}>
                  Pesan *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows="6"
                  className={styles.textarea}
                  placeholder="Ceritakan tentang proyek Anda atau bagaimana saya dapat membantu Anda..."></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`${styles.submitBtn} ${
                  isSubmitting ? styles.submitting : ""
                }`}>
                {isSubmitting ? (
                  <>
                    <div className={styles.spinner}></div>
                    Mengirim...
                  </>
                ) : (
                  <>
                    <span>Kirim Pesan</span>
                    <svg
                      className={styles.sendIcon}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                      />
                    </svg>
                  </>
                )}
              </button>

              {submitStatus === "success" && (
                <div className={styles.successMessage}>
                  ✅ Message sent successfully! I'll get back to you soon.
                </div>
              )}

              {submitStatus === "error" && (
                <div className={styles.errorMessage}>
                  ❌ Something went wrong. Please try again or contact me
                  directly.
                </div>
              )}
            </form>
          </div> */}

          {/* Contact Info & Social */}
          <div className={styles.contactSidebar}>
            {/* Contact Information */}
            <div className={styles.contactInfo}>
              <h3>Informasi Kontak</h3>
              <div className={styles.socialGrid}>
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    className={styles.infoItem}
                    style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className={styles.infoIcon}>{info.icon}</div>
                    <div className={styles.infoContent}>
                      <h4>{info.title}</h4>
                      {info.link ? (
                        <a href={info.link} className={styles.infoValue}>
                          {info.value}
                        </a>
                      ) : (
                        <span className={styles.infoValue}>{info.value}</span>
                      )}
                      <p className={styles.infoDescription}>
                        {info.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ Section */}
            {/* <div className={styles.faqSection}>
              <h3>Frequently Asked Questions</h3>
              <div className={styles.faqList}>
                {faqs.map((faq, index) => (
                  <details key={index} className={styles.faqItem}>
                    <summary className={styles.faqQuestion}>
                      {faq.question}
                      <svg
                        className={styles.faqArrow}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </summary>
                    <div className={styles.faqAnswer}>
                      <p>{faq.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div> */}
          </div>
          {/* Social Media */}
          <div className={styles.socialSection}>
            <h3>Sosial Media</h3>
            <div className={styles.socialGrid}>
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialCard}
                  style={{
                    animationDelay: `${index * 0.1}s`,
                    "--social-color": social.color,
                  }}>
                  <div className={styles.socialIcon}>{social.icon}</div>
                  <div className={styles.socialInfo}>
                    <span className={styles.socialName}>{social.name}</span>
                    <span className={styles.socialDesc}>
                      {social.description}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Action Buttons */}
        {/* <div className={styles.quickActions}>
          <h3>Prefer a different way to connect?</h3>
          <div className={styles.actionButtons}>
            <a href="mailto:hello@johndoe.dev" className={styles.actionBtn}>
              <span className={styles.actionIcon}>📧</span>
              <span>Send Email</span>
            </a>
            <a href="https://wa.me/6281234567890" className={styles.actionBtn}>
              <span className={styles.actionIcon}>💚</span>
              <span>WhatsApp</span>
            </a>
            <a href="tel:+6281234567890" className={styles.actionBtn}>
              <span className={styles.actionIcon}>📱</span>
              <span>Call Now</span>
            </a>
            <a href="/resume.pdf" className={styles.actionBtn}>
              <span className={styles.actionIcon}>📄</span>
              <span>Download CV</span>
            </a>
          </div>
        </div> */}
      </div>

      {/* Background Elements */}
      <div className={styles.bgElements}>
        <div className={styles.bgCircle1}></div>
        <div className={styles.bgCircle2}></div>
        <div className={styles.bgPattern}></div>
      </div>
    </section>
  );
}

export default Contact;
