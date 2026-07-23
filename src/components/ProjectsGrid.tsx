"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ProjectData {
  date: string;
  tag: string;
  title: string;
  problem: string;
  solution: string;
  impact: string;
  architecture: string;
  tech: string[];
}

const projectsData: ProjectData[] = [
  {
    date: "MAR-2K25",
    tag: "AI Observability & Cloud Operations",
    title: "AI Production Intelligence Platform",
    problem: "Lack of automated real-time incident diagnosis, root cause analysis, and unified observability across distributed microservice applications.",
    solution: "Architected an enterprise-grade AI-powered Production Intelligence Platform with 12 integrated observability modules, secure JWT/RBAC authentication, streaming AI Operations Copilot (Claude Sonnet 4.5), and automated PyTest/Playwright testing suites.",
    impact: "Streamlined operational troubleshooting, automated root cause analysis (RCA), and enabled real-time incident diagnosis across Kafka and Kubernetes clusters.",
    architecture: "12-module observability pipeline, streaming SSE AI copilot routing, Kafka/K8s telemetry integration, role-based access control (RBAC).",
    tech: ["Python", "React", "MongoDB", "Kafka", "Kubernetes", "Docker", "Claude Sonnet 4.5", "PyTest", "Playwright", "JWT"],
  },
  {
    date: "FEB-2K25",
    tag: "AI Marketplace & Strategy Payments",
    title: "Mini India AI Marketplace",
    problem: "High anti-bot scraping friction, complex payment reconciliation across multiple providers, and lack of real-time conversational product discovery in e-commerce.",
    solution: "Architected a full-stack e-commerce marketplace with 20+ REST APIs, RAG-powered AI Shopping Assistant (Mira via GPT-4.1 SSE streaming), anti-bot Playwright scraping ETL pipeline for 980+ products, and Strategy-pattern payment abstraction supporting Stripe, Apple Pay, and Google Pay.",
    impact: "Achieved 100% automated test coverage across 39 backend APIs and end-to-end workflows, seamless payment reconciliation, and real-time AI product recommendations.",
    architecture: "Clean Architecture with Spring Boot 3 & FastAPI, PostgreSQL + Flyway, Redis caching, OpenSearch, Docker/Kubernetes HPA, Helm, GitHub Actions CI/CD.",
    tech: ["React 19", "FastAPI", "Python", "MongoDB", "Spring Boot 3", "PostgreSQL", "Redis", "OpenSearch", "Docker", "Kubernetes", "Stripe", "OpenAI GPT-4.1"],
  },
  {
    date: "JAN-2K25",
    tag: "Multi-LLM Career & Recruitment Platform",
    title: "AI Career Coach Platform",
    problem: "LLM hallucinations in resume generation, fragmentation in job board aggregation, and lack of realistic domain-specific AI interview feedback.",
    solution: "Delivered a production-grade AI platform with 20+ modules, multi-LLM routing engine (GPT-5, Claude Sonnet 4.5, Gemini 2.5 Pro), parallel job aggregator (Greenhouse, Lever, Ashby, RemoteOK), interactive AI Interview Coach with Monaco editor & SVG whiteboard, and Google/MS Graph integrations.",
    impact: "Prevented resume hallucinations through fact-grounded prompting, optimized LLM costs, and enabled multi-dimensional candidate evaluation.",
    architecture: "Multi-LLM fallback routing system, parallel API aggregator engine, containerized micro-frontends with Docker & GitHub Actions CI/CD.",
    tech: ["Next.js 15", "React", "TypeScript", "MongoDB", "Node.js", "Tailwind CSS", "OpenAI GPT-5", "Claude Sonnet 4.5", "Gemini 2.5 Pro", "Docker", "Google OAuth", "Monaco Editor"],
  },
  {
    date: "JAN-2K25",
    tag: "Cloud-native Banking Platform",
    title: "Enterprise Banking Microservices Platform",
    problem: "Processing high-volume financial transactions securely and in real time while maintaining strict regulatory compliance and 99.95% system availability.",
    solution: "Developed decoupled event-driven microservices using Java 17, Spring Boot, Spring Security (OAuth 2.0/JWT), and Apache Kafka streams for pub-sub transactional data flows.",
    impact: "Achieved 99.95% system availability, reduced application security vulnerabilities by 30%, and enhanced data throughput by 40%.",
    architecture: "Decoupled pub-sub pattern, secure API Gateway routing, distributed caching, and microservices orchestration on Kubernetes.",
    tech: ["Java 17", "Spring Boot", "Kafka", "OAuth 2.0", "PostgreSQL", "Kubernetes", "Azure"],
  },
  {
    date: "DEC-2K21",
    tag: "Transactional Database Engineering",
    title: "Financial Transaction Processing System",
    problem: "Database lockouts, scaling bottlenecks, and high read/write latency during peak customer transaction volumes.",
    solution: "Designed and optimized database structures, refactored JPA/Hibernate object mappings, and tuned complex queries using PostgreSQL/Oracle indexing strategies.",
    impact: "Reduced query response latencies by 35% and optimized system resource utilization under high-volume database loads.",
    architecture: "Connection pooling tuning, custom query indexing, read-replicas, and memory-optimized distributed caches.",
    tech: ["Java", "Spring Boot", "Hibernate", "PostgreSQL", "Oracle", "Redis"],
  },
  {
    date: "JAN-2K20",
    tag: "Service Modularization & Claims Integration",
    title: "Insurance Claims Management Platform",
    problem: "Tight coupling in monolithic insurance code leading to slow deployments, deployment dependencies, and failure propagation.",
    solution: "Migrated monolithic policy and claims codebases to a modular, cloud-hosted microservices architecture using Spring MVC and Kafka event messaging.",
    impact: "Reduced deployment cycles, prevented system cascading failures, and accelerated claim processing workflows.",
    architecture: "Event-driven architecture, distributed transaction patterns, and containerized deployment in Azure App Services.",
    tech: ["Java", "Spring Boot", "Spring MVC", "Kafka", "PostgreSQL", "Azure"],
  },
  {
    date: "FEB-2K25",
    tag: "DevOps & Cloud-native Automation",
    title: "Cloud-native Backend Infrastructure",
    problem: "Slow, error-prone manual deployment pipelines, lack of infrastructure repeatability, and limited operational visibility.",
    solution: "Automated end-to-end CI/CD pipelines with Jenkins/GitHub Actions, provisioning cloud environments dynamically using Terraform IaC and monitoring with Azure Monitor.",
    impact: "Decreased cloud environment provisioning time by 50%, accelerated delivery cycles to weekly releases, and reduced MTTR by 45%.",
    architecture: "Declarative Infrastructure as Code (IaC), zero-downtime blue-green deployments, centralized logs and traces.",
    tech: ["Docker", "Kubernetes", "Terraform", "Jenkins", "GitHub Actions", "Azure", "AWS"],
  },
];

export default function ProjectsGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    // Glow effect mouse tracking
    const cards = cardRefs.current;
    const handleMouseMove = (e: MouseEvent, card: HTMLDivElement) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    };

    cards.forEach((card) => {
      if (!card) return;
      const callback = (e: MouseEvent) => handleMouseMove(e, card);
      card.addEventListener("mousemove", callback);
      (card as any)._mousemoveCallback = callback;
    });

    // GSAP ScrollTrigger stagger entrance animation
    const ctx = gsap.context(() => {
      if (cards.length) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 60, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: "back.out(1.4)",
            stagger: 0.12,
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, containerRef);

    return () => {
      cards.forEach((card) => {
        if (!card) return;
        card.removeEventListener("mousemove", (card as any)._mousemoveCallback);
      });
      ctx.revert();
    };
  }, []);

  return (
    <section className="projects-section" id="projects">
      <h2 className="section-title">
        Projects Showcase - <span className="purple-text">What I&apos;ve Built!</span>
      </h2>
      <br />
      <div className="experience-grid" ref={containerRef}>
        {projectsData.map((project, idx) => (
          <div
            key={project.title}
            ref={(el) => {
              if (el) cardRefs.current[idx] = el;
            }}
            className="experience-card"
          >
            <div className="experience-date">{project.date}</div>
            <div className="project-tag" style={{ display: "inline-block", width: "max-content" }}>
              {project.tag}
            </div>
            <h3>{project.title}</h3>

            <div className="flex flex-col gap-3 text-[#d1d5db] text-[0.98rem] leading-relaxed mb-6 flex-grow">
              <div>
                <strong className="text-white text-sm tracking-wider uppercase block mb-1">
                  Problem
                </strong>
                <span className="text-gray-300">{project.problem}</span>
              </div>
              <div>
                <strong className="text-white text-sm tracking-wider uppercase block mb-1">
                  Solution
                </strong>
                <span className="text-gray-300">{project.solution}</span>
              </div>
              <div>
                <strong className="text-white text-sm tracking-wider uppercase block mb-1">
                  Architecture Highlights
                </strong>
                <span className="text-gray-300">{project.architecture}</span>
              </div>
              <div>
                <strong className="text-white text-sm tracking-wider uppercase block mb-1">
                  Business Impact
                </strong>
                <span className="text-[#a855f7] font-semibold">{project.impact}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-gray-300 hover:border-[#a855f7]/30 hover:text-white transition-colors duration-300"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="project-links-wrapper">
              <span className="project-btn inactive-btn">
                <i className="fa-solid fa-server"></i> System Demo
              </span>
              <span className="project-btn inactive-btn">
                <i className="fa-solid fa-lock"></i> Confidential Code
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
