"use client";

import { useEffect, useRef, useState } from "react";

export default function About() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.3,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsExpanded(true);
        } else {
          setIsExpanded(false);
        }
      });
    }, observerOptions);

    const el = cardRef.current;
    if (el) {
      observer.observe(el);
    }

    return () => {
      if (el) {
        observer.unobserve(el);
      }
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card || !isExpanded) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    const title = card.querySelector("h2") as HTMLElement;
    const para = card.querySelector("p") as HTMLElement;

    if (title) title.style.transform = "translateZ(40px)";
    if (para) para.style.transform = "translateZ(20px)";

    card.style.transition = "transform 0.1s ease-out";
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card || !isExpanded) return;

    card.style.transition = "transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)";
    card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale(1)";

    const title = card.querySelector("h2") as HTMLElement;
    const para = card.querySelector("p") as HTMLElement;
    
    if (title) title.style.transform = "translateZ(0)";
    if (para) para.style.transform = "translateZ(0)";

    setTimeout(() => {
      if (card) card.style.transition = "";
    }, 600);
  };

  return (
    <section className="about-section" id="about">
      <div
        ref={cardRef}
        className={`glass-card scroll-reveal ${isExpanded ? "expanded" : ""}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <h2>
          About Me - <span className="purple-text">Behind The Code!</span>
        </h2>
        <p>
          I am a Senior Software Engineer who thrives on building scalable systems,
          designing robust backend architectures, and solving complex technical
          challenges. My professional journey is built on a foundation of
          continuous learning and adaptability, enabling me to deliver high-availability
          enterprise applications across banking and insurance consulting environments. I
          value clean code, system performance, and close collaboration with cross-functional
          teams to bring business-critical features to life.
          <br />
          <br />
          At my core, I am driven by a desire to automate workflows, optimize database
          efficiency, and leverage cloud-native technologies to build resilient systems
          that power modern digital experiences.
        </p>
      </div>
    </section>
  );
}
