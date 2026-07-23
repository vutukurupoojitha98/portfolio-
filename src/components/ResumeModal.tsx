"use client";

import { useEffect } from "react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="resume-modal show"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="resume-modal-content glass-card max-h-[90vh] overflow-hidden flex flex-col">
        <span className="close-modal" onClick={onClose}>
          &times;
        </span>
        <h2 className="mb-5 text-2xl font-bold">
          My Resume - <span className="purple-text">On Paper!</span>
        </h2>

        {/* Action Buttons: Download original */}
        <div className="mb-4 flex gap-4">
          <a
            href="/Poojitha_Resume.docx"
            download
            className="px-6 py-2.5 bg-[#a855f7]/20 border border-[#a855f7]/50 rounded-full font-semibold text-sm tracking-wider uppercase text-white hover:bg-[#a855f7]/30 transition-all duration-300 shadow-[0_0_15px_rgba(168,85,247,0.2)]"
          >
            <i className="fa-solid fa-download mr-2" />
            Download DOCX
          </a>
        </div>

        {/* Scrollable document wrapper mimicking a high-quality sheet of paper */}
        <div className="resume-paper-container flex-grow overflow-y-auto leading-relaxed select-text">
          {/* Header */}
          <div className="text-center border-b border-white/10 pb-6 mb-6">
            <h1 className="text-3xl font-extrabold text-white tracking-wide">
              POOJITHA VUTUKURU
            </h1>
            <p className="text-[#a855f7] font-semibold tracking-wider text-sm mt-1 uppercase">
              Senior Software Engineer
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-400 mt-3 font-medium">
              <span>
                <i className="fa-solid fa-envelope mr-1 text-[#a855f7]" />
                poojithav966@gmail.com
              </span>
              <span>
                <i className="fa-solid fa-phone mr-1 text-[#a855f7]" />
                +1 959-227-6400
              </span>
              <span>
                <i className="fa-brands fa-linkedin mr-1 text-[#a855f7]" />
                linkedin.com/in/poojithavutukuru
              </span>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#a855f7] mb-2 border-b border-white/5 pb-1">
              Professional Summary
            </h3>
            <p className="text-gray-300 text-sm">
              Senior Software Engineer with 5 years of experience designing, developing, and deploying scalable enterprise applications across banking and technology consulting environments. Strong expertise in backend development, cloud-native architectures, microservices, RESTful APIs, and distributed systems using Java technologies. Proven track record of improving application performance, automating deployments, and delivering secure, high-availability solutions in Agile environments. Experienced collaborating with cross-functional teams, stakeholders, and global delivery models to deliver business-critical applications on time and within scope. Adept at leveraging modern DevOps practices and cloud platforms to optimize software delivery and operational efficiency.
            </p>
          </div>

          {/* Technical Skills */}
          <div className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#a855f7] mb-3 border-b border-white/5 pb-1">
              Technical Skills
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <p className="mb-1">
                  <strong className="text-white">Programming Languages:</strong>{" "}
                  <span className="text-gray-400">Java, Python, JavaScript, SQL, TypeScript</span>
                </p>
                <p className="mb-1">
                  <strong className="text-white">Backend Technologies:</strong>{" "}
                  <span className="text-gray-400">Spring Boot, Spring MVC, Spring Security, Hibernate, JPA, Microservices, REST APIs, GraphQL</span>
                </p>
                <p className="mb-1">
                  <strong className="text-white">Frontend Technologies:</strong>{" "}
                  <span className="text-gray-400">React.js, Angular, HTML5, CSS3, Bootstrap</span>
                </p>
                <p className="mb-1">
                  <strong className="text-white">Databases:</strong>{" "}
                  <span className="text-gray-400">Oracle, MySQL, PostgreSQL, MongoDB, Redis</span>
                </p>
              </div>
              <div>
                <p className="mb-1">
                  <strong className="text-white">Cloud Platforms:</strong>{" "}
                  <span className="text-gray-400">AWS (EC2, S3, RDS, Lambda, CloudWatch, IAM), Microsoft Azure</span>
                </p>
                <p className="mb-1">
                  <strong className="text-white">DevOps & CI/CD:</strong>{" "}
                  <span className="text-gray-400">Docker, Kubernetes, Jenkins, GitHub Actions, Terraform, Ansible</span>
                </p>
                <p className="mb-1">
                  <strong className="text-white">Messaging & Streaming:</strong>{" "}
                  <span className="text-gray-400">Apache Kafka, RabbitMQ</span>
                </p>
                <p className="mb-1">
                  <strong className="text-white">Testing Frameworks:</strong>{" "}
                  <span className="text-gray-400">JUnit, Mockito, Postman, Selenium, TestNG</span>
                </p>
              </div>
            </div>
          </div>

          {/* Professional Experience */}
          <div className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#a855f7] mb-4 border-b border-white/5 pb-1">
              Professional Experience
            </h3>

            {/* SoFi */}
            <div className="mb-6">
              <div className="flex justify-between items-start flex-wrap gap-1 mb-2">
                <div>
                  <h4 className="text-sm font-bold text-white">SoFi</h4>
                  <p className="text-xs text-[#a855f7] italic">Senior Software Engineer</p>
                </div>
                <span className="text-xs text-gray-400 font-medium">
                  Jan 2025 – Present | San Francisco, CA
                </span>
              </div>
              <ul className="list-disc pl-4 text-xs text-gray-300 space-y-1.5">
                <li>Developed scalable microservices using Java 17, Spring Boot, and REST APIs, enabling secure processing of high-volume financial transactions with 99.95% system availability.</li>
                <li>Implemented secure authentication and authorization using Spring Security, OAuth 2.0, and JWT, strengthening application security and reducing vulnerabilities by 30%.</li>
                <li>Designed and optimized event-driven transaction workflows using Apache Kafka, enabling real-time financial data processing and improving throughput by 40%.</li>
                <li>Enhanced database performance using advanced query tuning, indexing strategies, and schema optimization in PostgreSQL and Oracle, reducing latency by 35%.</li>
                <li>Built containerized applications using Docker and Kubernetes, improving deployment consistency and reducing provisioning time by 50%.</li>
                <li>Automated CI/CD pipelines using Jenkins, GitHub Actions, and Terraform, enabling faster, reliable, and repeatable release cycles (biweekly to weekly).</li>
                <li>Integrated cloud services using Microsoft Azure (Azure App Services, Azure DevOps, Azure Monitor, Azure Storage, Azure Active Directory) to enhance scalability, monitoring, and operational reliability.</li>
                <li>Collaborated in Agile Scrum teams with product owners, business analysts, and QA teams to deliver secure and compliant banking features within strict regulatory timelines.</li>
                <li>Built and executed unit and integration test suites using JUnit, Mockito, and Postman, increasing test coverage to 90%+ and improving release stability.</li>
                <li>Led production support and incident resolution, leveraging observability tools and log analysis to reduce MTTR by 45% and improve system resilience.</li>
              </ul>
            </div>

            {/* TCS */}
            <div className="mb-6">
              <div className="flex justify-between items-start flex-wrap gap-1 mb-2">
                <div>
                  <h4 className="text-sm font-bold text-white">
                    Tata Consultancy Services (TCS)
                  </h4>
                  <p className="text-xs text-[#a855f7] italic">Java Backend Developer</p>
                </div>
                <span className="text-xs text-gray-400 font-medium">
                  Dec 2021 – Aug 2023 | India
                </span>
              </div>
              <ul className="list-disc pl-4 text-xs text-gray-300 space-y-1.5">
                <li>Developed and maintained enterprise backend applications using Java, Spring Boot, Hibernate, and Microservices Architecture, ensuring scalable and maintainable system design.</li>
                <li>Designed and implemented RESTful APIs for enterprise applications, improving system integration efficiency and reducing development effort by 25%.</li>
                <li>Built reusable service components and business logic modules using Spring Boot, accelerating feature delivery cycles by 20%.</li>
                <li>Optimized database performance through query tuning, indexing, and schema enhancements in Oracle and MySQL, improving response time by 30%.</li>
                <li>Implemented asynchronous communication using Apache Kafka, enabling reliable high-volume transaction processing and improved system scalability.</li>
                <li>Contributed across full SDLC phases including requirement analysis, design, development, testing, deployment, and production support in Agile environments.</li>
                <li>Automated build and deployment pipelines using Jenkins, Git, and Maven, reducing manual deployment effort by 40% and improving release consistency.</li>
                <li>Collaborated with cross-functional Agile teams using Jira and Confluence, ensuring timely delivery of sprint commitments and high-quality releases.</li>
                <li>Developed unit and integration test cases using JUnit and Mockito, improving code reliability and reducing production defects by 25%.</li>
                <li>Supported production systems using AWS (EC2, S3, RDS, Lambda, CloudWatch, IAM), enabling monitoring, logging, and performance optimization with faster incident resolution.</li>
              </ul>
            </div>

            {/* Reliance */}
            <div>
              <div className="flex justify-between items-start flex-wrap gap-1 mb-2">
                <div>
                  <h4 className="text-sm font-bold text-white">Reliance General Insurance</h4>
                  <p className="text-xs text-[#a855f7] italic">Java Developer</p>
                </div>
                <span className="text-xs text-gray-400 font-medium">
                  Jan 2020 – Nov 2021 | India
                </span>
              </div>
              <ul className="list-disc pl-4 text-xs text-gray-300 space-y-1.5">
                <li>Developed backend services using Java, Spring Boot, and REST APIs for insurance policy and claims management systems, ensuring scalable and maintainable architecture.</li>
                <li>Built and maintained microservices using Spring Boot and Spring MVC, improving system modularity and reducing deployment dependencies.</li>
                <li>Implemented secure authentication and authorization using Spring Security, enhancing application security for sensitive insurance data.</li>
                <li>Designed and optimized relational database structures using MySQL and PostgreSQL, improving query performance and data retrieval efficiency.</li>
                <li>Integrated event-driven communication using Kafka, enabling asynchronous processing of insurance claims and policy updates.</li>
                <li>Participated in full SDLC activities including requirement analysis, development, testing, and production support in an Agile Scrum environment.</li>
                <li>Deployed and monitored applications using Microsoft Azure (Azure App Services, Azure DevOps, Azure SQL Database, Azure Monitor) ensuring high availability and system reliability.</li>
                <li>Developed unit and integration test cases using JUnit and Mockito, improving code quality and reducing post-release defects.</li>
              </ul>
            </div>
          </div>

          {/* Key Projects */}
          <div className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#a855f7] mb-3 border-b border-white/5 pb-1">
              Key Projects
            </h3>

            {/* AI Production Intelligence Platform */}
            <div className="mb-4">
              <div className="flex justify-between items-start flex-wrap gap-1 mb-1">
                <h4 className="text-sm font-bold text-white">AI Production Intelligence Platform <span className="text-xs text-gray-400 font-normal">(Personal Project)</span></h4>
              </div>
              <p className="text-xs text-[#a855f7] italic mb-1.5 font-mono">
                Tech Stack: Python, React, MongoDB, JWT, REST APIs, Apache Kafka, Kubernetes, Docker, Claude Sonnet 4.5, PyTest, Playwright
              </p>
              <ul className="list-disc pl-4 text-xs text-gray-300 space-y-1">
                <li>Architected and developed an enterprise-grade AI-powered Production Intelligence Platform for monitoring distributed applications with 12 integrated modules, including Incident Management, AI Root Cause Analysis (RCA), Kafka Monitoring, Kubernetes Monitoring, Database Analytics, Deployment Tracking, Distributed Tracing, Timeline, AI Copilot, Notifications, and Administration.</li>
                <li>Designed secure REST APIs with JWT-based authentication and Role-Based Access Control (RBAC) supporting Admin, SRE, Developer, and Viewer roles.</li>
                <li>Built an AI-powered Operations Copilot with streaming responses to analyze incidents, explain root causes, assess deployment risks, and assist production troubleshooting using Claude Sonnet 4.5.</li>
                <li>Developed interactive observability dashboards for monitoring application health, request throughput, error rates, latency, infrastructure status, deployments, and active incidents.</li>
                <li>Implemented automated backend and end-to-end testing using PyTest and Playwright, achieving successful verification of authentication, dashboards, RBAC, incident workflows, and AI-assisted features.</li>
              </ul>
            </div>

            {/* Mini India AI Marketplace */}
            <div className="mb-4">
              <div className="flex justify-between items-start flex-wrap gap-1 mb-1">
                <h4 className="text-sm font-bold text-white">Mini India AI Marketplace</h4>
              </div>
              <p className="text-xs text-[#a855f7] italic mb-1.5 font-mono">
                Tech Stack: React 19, FastAPI, Python, MongoDB, Spring Boot 3, PostgreSQL, Redis, OpenSearch, Docker, Kubernetes, Helm, GitHub Actions, Stripe, OpenAI GPT-4.1, Playwright, Tailwind CSS
              </p>
              <ul className="list-disc pl-4 text-xs text-gray-300 space-y-1">
                <li>Architected and built a full-stack AI-powered e-commerce marketplace using React 19, FastAPI, MongoDB, and Tailwind CSS, implementing 20+ REST APIs, JWT session-cookie authentication, RBAC (Customer/Seller/Admin), and a Strategy-based payment abstraction supporting Stripe with plug-and-play integration for Revolut, Apple Pay, and Google Pay.</li>
                <li>Developed Mira, an AI Shopping Assistant powered by OpenAI GPT-4.1 + RAG, enabling natural-language product discovery over a live catalog with Server-Sent Event (SSE) streaming for real-time conversational responses.</li>
                <li>Engineered an automated Playwright scraping pipeline that bypassed JavaScript anti-bot protections, extracting and normalizing 980+ live products across 13 categories into MongoDB through idempotent ETL workflows.</li>
                <li>Delivered a complete Stripe payment lifecycle including secure checkout sessions, webhook-driven payment reconciliation, coupon validation, address management, order tracking, and refund-ready transaction ledger.</li>
                <li>Designed an enterprise-ready cloud architecture using Spring Boot 3 (Clean Architecture), PostgreSQL + Flyway, Redis caching, OpenSearch, Docker, Kubernetes (HPA, Ingress, PodDisruptionBudget), Helm, and GitHub Actions CI/CD.</li>
              </ul>
            </div>

            {/* AI Career Coach Platform */}
            <div className="mb-4">
              <div className="flex justify-between items-start flex-wrap gap-1 mb-1">
                <h4 className="text-sm font-bold text-white">AI Career Coach Platform</h4>
              </div>
              <p className="text-xs text-[#a855f7] italic mb-1.5 font-mono">
                Tech Stack: Next.js 15, React, TypeScript, MongoDB, Node.js, Tailwind CSS, shadcn/ui, OpenAI GPT-5, Claude Sonnet 4.5, Gemini 2.5 Pro, Docker, GitHub Actions, Google OAuth, Microsoft Graph API, Monaco Editor
              </p>
              <ul className="list-disc pl-4 text-xs text-gray-300 space-y-1">
                <li>Architected and delivered a production-grade AI Career Platform using Next.js 15, TypeScript, MongoDB, Tailwind CSS, and shadcn/ui, integrating 20+ AI-powered modules spanning resume optimization, job search, interview preparation, recruiter CRM, and career analytics.</li>
                <li>Designed a multi-LLM routing framework supporting OpenAI GPT-5, Claude Sonnet 4.5, and Gemini 2.5 Pro, enabling model selection, structured JSON outputs, cost optimization, and fact-grounded prompting that prevents résumé hallucinations.</li>
                <li>Built a modular job aggregation engine integrating Greenhouse, Lever, Ashby, and RemoteOK APIs, with parallel data fetching, intelligent deduplication, source telemetry, and AI-powered fallback recommendations.</li>
                <li>Implemented an AI Interview Coach supporting behavioral, coding, system design, HR, managerial, and domain interviews with voice input, Monaco editor, SVG whiteboard, AI scoring across four dimensions, and personalized learning roadmaps.</li>
                <li>Containerized the platform with Docker, automated testing and deployment through GitHub Actions, and built reusable, scalable application architecture for production deployment.</li>
              </ul>
            </div>
          </div>

          {/* Education */}
          <div className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#a855f7] mb-2 border-b border-white/5 pb-1">
              Education
            </h3>
            <div className="flex justify-between items-start flex-wrap gap-1 text-xs">
              <div>
                <h4 className="text-sm font-bold text-white">University of Bridgeport</h4>
                <p className="text-gray-300">Master&apos;s in Computer Science</p>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#a855f7] mb-2 border-b border-white/5 pb-1">
              Certifications
            </h3>
            <div className="text-xs text-gray-300">
              <p>Java Full Stack Programming from APEC</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
