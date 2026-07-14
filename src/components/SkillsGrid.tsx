"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SkillItem {
  name: string;
  iconClass: string;
  color?: string;
  category: "languages" | "backend" | "frontend" | "database" | "cloud-devops" | "testing-tools";
}

const skillsData: SkillItem[] = [
  // Languages
  { name: "Java", iconClass: "devicon-java-plain colored", category: "languages" },
  { name: "Python", iconClass: "fa-brands fa-python", color: "#3776AB", category: "languages" },
  { name: "TypeScript", iconClass: "devicon-typescript-plain colored", category: "languages" },
  { name: "JavaScript", iconClass: "devicon-javascript-plain colored", category: "languages" },
  { name: "SQL", iconClass: "fa-solid fa-database", color: "#00758F", category: "languages" },

  // Backend
  { name: "Spring Boot", iconClass: "devicon-spring-original colored", category: "backend" },
  { name: "Spring MVC", iconClass: "devicon-spring-original", color: "#6DB33F", category: "backend" },
  { name: "Spring Security", iconClass: "fa-solid fa-shield-halved", color: "#6DB33F", category: "backend" },
  { name: "Hibernate / JPA", iconClass: "devicon-hibernate-plain colored", category: "backend" },
  { name: "Microservices", iconClass: "fa-solid fa-cubes", color: "#a855f7", category: "backend" },
  { name: "REST APIs", iconClass: "fa-solid fa-network-wired", color: "#38bdf8", category: "backend" },
  { name: "GraphQL", iconClass: "devicon-graphql-plain colored", category: "backend" },
  { name: "Kafka", iconClass: "fa-solid fa-comments", color: "#ffffff", category: "backend" },
  { name: "RabbitMQ", iconClass: "fa-solid fa-paper-plane", color: "#FF6600", category: "backend" },

  // Frontend
  { name: "React.js", iconClass: "devicon-react-original colored", category: "frontend" },
  { name: "Angular", iconClass: "devicon-angularjs-plain colored", category: "frontend" },
  { name: "HTML5", iconClass: "devicon-html5-plain colored", category: "frontend" },
  { name: "CSS3", iconClass: "devicon-css3-plain colored", category: "frontend" },
  { name: "Bootstrap", iconClass: "devicon-bootstrap-plain colored", category: "frontend" },

  // Database
  { name: "PostgreSQL", iconClass: "devicon-postgresql-plain colored", category: "database" },
  { name: "Oracle DB", iconClass: "devicon-oracle-original colored", category: "database" },
  { name: "MySQL", iconClass: "devicon-mysql-plain colored", category: "database" },
  { name: "MongoDB", iconClass: "devicon-mongodb-plain colored", category: "database" },
  { name: "Redis", iconClass: "devicon-redis-plain colored", category: "database" },

  // Cloud & DevOps
  { name: "AWS", iconClass: "fa-brands fa-aws", color: "#FF9900", category: "cloud-devops" },
  { name: "Microsoft Azure", iconClass: "devicon-azure-plain colored", category: "cloud-devops" },
  { name: "Docker", iconClass: "devicon-docker-plain colored", category: "cloud-devops" },
  { name: "Kubernetes", iconClass: "devicon-kubernetes-plain colored", category: "cloud-devops" },
  { name: "Terraform", iconClass: "devicon-terraform-plain colored", category: "cloud-devops" },
  { name: "Ansible", iconClass: "devicon-ansible-plain colored", category: "cloud-devops" },
  { name: "Jenkins", iconClass: "devicon-jenkins-line colored", category: "cloud-devops" },
  { name: "GitHub Actions", iconClass: "fa-solid fa-gears", color: "#4183C4", category: "cloud-devops" },

  // Testing & Tools
  { name: "JUnit", iconClass: "fa-solid fa-vial", color: "#ca8a04", category: "testing-tools" },
  { name: "Mockito", iconClass: "fa-solid fa-vial-circle-check", color: "#ca8a04", category: "testing-tools" },
  { name: "Postman", iconClass: "devicon-postman-plain colored", category: "testing-tools" },
  { name: "Selenium", iconClass: "devicon-selenium-original colored", category: "testing-tools" },
  { name: "Agile / Scrum", iconClass: "fa-solid fa-rotate", color: "#22c55e", category: "testing-tools" },
];

const categories = [
  { id: "all", label: "All Skills" },
  { id: "languages", label: "Languages" },
  { id: "backend", label: "Backend & Messaging" },
  { id: "frontend", label: "Frontend" },
  { id: "database", label: "Databases" },
  { id: "cloud-devops", label: "Cloud & DevOps" },
  { id: "testing-tools", label: "Tools & Testing" },
];

export default function SkillsGrid() {
  const [activeCategory, setActiveCategory] = useState("all");
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredSkills =
    activeCategory === "all"
      ? skillsData
      : skillsData.filter((skill) => skill.category === activeCategory);

  useEffect(() => {
    // GSAP ScrollTrigger for initial grid load
    const cards = gridRef.current?.querySelectorAll(".skill-card");
    if (cards && cards.length) {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 40, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          ease: "power2.out",
          stagger: {
            each: 0.04,
            from: "start",
          },
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }
  }, []);

  // Animate on active category change
  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll(".skill-card");
    if (cards && cards.length) {
      gsap.fromTo(
        cards,
        { opacity: 0, scale: 0.9, y: 15 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.35,
          stagger: 0.02,
          ease: "power2.out",
        }
      );
    }
  }, [activeCategory]);

  return (
    <section className="skills-section" id="skills">
      <h2 className="section-title">
        Technical Skills - <span className="purple-text">Core Expertise!</span>
      </h2>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-10 max-w-4xl mx-auto px-4">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide uppercase transition-all duration-300 border backdrop-blur-md cursor-pointer ${
              activeCategory === cat.id
                ? "bg-[#a855f7]/20 border-[#a855f7] text-white shadow-[0_0_15px_rgba(168,85,247,0.3)] scale-[1.02]"
                : "bg-white/3 border-white/10 text-gray-400 hover:border-white/20 hover:text-white hover:bg-white/5"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="skill-grid" ref={gridRef}>
        {filteredSkills.map((skill) => (
          <div key={skill.name} className="skill-card">
            <i
              className={skill.iconClass}
              style={skill.color ? { color: skill.color } : undefined}
            />
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
