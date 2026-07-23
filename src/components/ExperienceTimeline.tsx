"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface TimelineItemData {
  number: string;
  company: string;
  logo: string;
  role: string;
  duration: string;
  description: string[];
}

const experienceData: TimelineItemData[] = [
  {
    number: "01",
    company: "SoFi",
    logo: "Sofi_Icon.png",
    role: "Senior Software Engineer",
    duration: "JAN 2025 – PRESENT",
    description: [
      "Developed scalable microservices using Java 17, Spring Boot, and REST APIs, enabling secure processing of high-volume financial transactions with 99.95% system availability.",
      "Implemented secure authentication and authorization using Spring Security, OAuth 2.0, and JWT, strengthening application security and reducing vulnerabilities by 30%.",
      "Designed and optimized event-driven transaction workflows using Apache Kafka, enabling real-time financial data processing and improving throughput by 40%.",
      "Enhanced database performance using advanced query tuning, indexing strategies, and schema optimization in PostgreSQL and Oracle, reducing latency by 35%.",
      "Built containerized applications using Docker and Kubernetes, improving deployment consistency and reducing provisioning time by 50%."
    ],
  },
  {
    number: "02",
    company: "Tata Consultancy Services (TCS)",
    logo: "Tcs_Icon.png",
    role: "Java Backend Developer",
    duration: "DEC 2021 – AUG 2023",
    description: [
      "Developed and maintained enterprise backend applications using Java, Spring Boot, Hibernate, and Microservices Architecture, ensuring scalable and maintainable system design.",
      "Designed and implemented RESTful APIs for enterprise applications, improving system integration efficiency and reducing development effort by 25%.",
      "Built reusable service components and business logic modules using Spring Boot, accelerating feature delivery cycles by 20%.",
      "Optimized database performance through query tuning, indexing, and schema enhancements in Oracle and MySQL, improving response time by 30%.",
      "Implemented asynchronous communication using Apache Kafka, enabling reliable high-volume transaction processing and improved system scalability."
    ],
  },
  {
    number: "03",
    company: "Reliance General Insurance",
    logo: "Reliance_Icon.png",
    role: "Java Developer",
    duration: "JAN 2020 – NOV 2021",
    description: [
      "Developed backend services using Java, Spring Boot, and REST APIs for insurance policy and claims management systems, ensuring scalable and maintainable architecture.",
      "Built and maintained microservices using Spring Boot and Spring MVC, improving system modularity and reducing deployment dependencies.",
      "Implemented secure authentication and authorization using Spring Security, enhancing application security for sensitive insurance data.",
      "Designed and optimized relational database structures using MySQL and PostgreSQL, improving query performance and data retrieval efficiency.",
      "Integrated event-driven communication using Kafka, enabling asynchronous processing of insurance claims and policy updates."
    ],
  },
];

export default function ExperienceTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const itemsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 1. Scroll-linked Timeline Line and Dots animation
    const handleScroll = () => {
      const timelineSection = sectionRef.current;
      const timelineProgress = progressRef.current;
      if (!timelineSection || !timelineProgress) return;

      const timelineDots = timelineSection.querySelectorAll(".timeline-dot");

      const sectionRect = timelineSection.getBoundingClientRect();
      const sectionTop = sectionRect.top;
      const sectionHeight = sectionRect.height;
      const windowHeight = window.innerHeight;

      const startOffset = windowHeight / 2;
      const scrollDistance = startOffset - sectionTop;

      let progressPercentage = (scrollDistance / sectionHeight) * 100;
      progressPercentage = Math.max(0, Math.min(100, progressPercentage));

      timelineProgress.style.height = `${progressPercentage}%`;

      const lineBottom = timelineProgress.getBoundingClientRect().bottom;

      timelineDots.forEach((dot) => {
        const dotRect = dot.getBoundingClientRect();
        const dotTop = dotRect.top;

        if (lineBottom > dotTop) {
          dot.classList.add("active");
        } else {
          dot.classList.remove("active");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Trigger initial state

    // 2. GSAP ScrollTrigger reveals for timeline items
    const items = itemsContainerRef.current?.querySelectorAll(".timeline-item");
    const ctx = gsap.context(() => {
      if (items) {
        items.forEach((item) => {
          const isLeft = item.classList.contains("left");
          gsap.fromTo(
            item,
            { opacity: 0, x: isLeft ? -80 : 80 },
            {
              opacity: 1,
              x: 0,
              duration: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: item,
                start: "top 85%",
                toggleActions: "play none none reverse",
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      ctx.revert();
    };
  }, []);

  return (
    <section className="projects-section" id="experience" ref={sectionRef}>
      <h2 className="section-title">
        Work Experience - <span className="purple-text">Professional Journey!</span>
      </h2>
      <br />
      <div className="timeline" ref={itemsContainerRef}>
        <div className="timeline-line">
          <div className="timeline-progress" ref={progressRef} />
        </div>

        {experienceData.map((item, idx) => {
          const isLeft = idx % 2 === 0;
          return (
            <div
              key={item.number}
              className={`timeline-item ${isLeft ? "left" : "right"}`}
            >
              <div className="timeline-number">{item.number}</div>
              <div className="timeline-content">
                <div className="project-tag">{item.company}</div>
                <img
                  src={`/portfolio_assests/${item.logo}`}
                  alt={`${item.company} Logo`}
                  className="company-logo"
                />
                <h3>{item.role}</h3>
                <div className="text-left py-2 px-1 text-[#d1d5db] leading-relaxed text-[1.05rem]">
                  {item.description.map((bullet, bulletIdx) => (
                    <div key={bulletIdx} className="mb-4">
                      • {bullet}
                    </div>
                  ))}
                </div>
              </div>
              <div className="timeline-date">{item.duration}</div>
              <div className="timeline-dot" />
            </div>
          );
        })}
      </div>
    </section>
  );
}
