"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CertificationsGrid() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = containerRef.current?.querySelectorAll(".cert-item");
    if (cards && cards.length) {
      gsap.fromTo(
        cards,
        { opacity: 0, scale: 0.92, filter: "blur(8px)" },
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 1,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }
  }, []);

  return (
    <section className="certifications-section" id="certifications">
      <h2 className="section-title">
        Certifications - <span className="purple-text">Learning Milestones!</span>
      </h2>

      <div className="flex justify-center" ref={containerRef}>
        <div className="cert-item max-w-lg w-full">
          <div className="cert-img-wrapper relative flex items-center justify-center bg-gradient-to-br from-[#12072B] to-[#0A0518] border-b border-white/5 overflow-hidden">
            {/* Custom high-end CSS Certificate Graphic */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.15),transparent_60%)]" />
            <div className="flex flex-col items-center justify-center p-8 text-center relative z-10 select-none">
              <div className="w-16 h-16 rounded-full bg-[#a855f7]/10 border border-[#a855f7]/40 flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
                <i className="devicon-java-plain colored text-3xl" />
              </div>
              <h4 className="text-white font-valorant text-lg tracking-wider mb-1">
                JAVA FULL STACK
              </h4>
              <span className="text-[#a855f7] text-xs font-semibold tracking-widest uppercase">
                APEC TRAINING CREDENTIAL
              </span>
            </div>
            
            <div className="cert-overlay">
              <span className="cert-overlay-link pointer-events-none">
                <span>Verified Credential</span>
              </span>
            </div>
          </div>
          <div className="cert-info">
            <h3>Java Full Stack Programming</h3>
            <p>
              Completed comprehensive training covering advanced Java engineering, Spring Boot microservices, Relational databases, front-end integrations (HTML5/CSS3/JavaScript), and enterprise software architecture.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
