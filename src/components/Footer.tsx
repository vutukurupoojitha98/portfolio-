"use client";

import { useEffect, useState } from "react";

export default function Footer() {
  const [shouldBounce, setShouldBounce] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = window.innerHeight;
      const scrollPos = window.scrollY;

      // Trigger bounce state if close to bottom (within 100px)
      if (clientHeight + scrollPos >= scrollHeight - 100) {
        setShouldBounce(true);
      } else {
        setShouldBounce(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2 className="footer-logo">
            Poojitha<span className="purple-text">Vutukuru</span>
          </h2>
          <p className="footer-tagline">
            Building Scalable, Resilient Enterprise Backend Solutions!
          </p>
        </div>

        <ul className="footer-nav-links">
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#experience">Experience</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#skills">Skills</a>
          </li>
          <li>
            <a href="#certifications">Certifications</a>
          </li>
          <li>
            <a href="#profiles">Profiles</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>

        <div className="footer-socials">
          <a
            href="https://linkedin.com/in/poojithavutukuru"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link linkedin"
            aria-label="LinkedIn Profile"
          >
            <i className="fa-brands fa-linkedin"></i>
          </a>
          <a
            href="https://github.com/poojithavutukuru"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link github"
            aria-label="GitHub Profile"
          >
            <i className="fa-brands fa-github"></i>
          </a>
          <a
            href="mailto:poojithav966@gmail.com"
            className="social-link email"
            aria-label="Send Email"
          >
            <i className="fa-solid fa-envelope"></i>
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; 2026 Poojitha Vutukuru | Designed & Developed with{" "}
          <i
            className="fa-solid fa-heart"
            style={{ color: "var(--accent-purple)" }}
          ></i>{" "}
          !{" "}
        </p>
        <button
          onClick={scrollToTop}
          className={`back-to-top cursor-pointer ${shouldBounce ? "bounce" : ""}`}
          aria-label="Back to Top"
        >
          <i className="fa-solid fa-arrow-up"></i>
        </button>
      </div>
    </footer>
  );
}
