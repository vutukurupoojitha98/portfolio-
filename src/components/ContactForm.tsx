"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ContactForm() {
  const containerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  
  // Submission Statuses: "idle" | "sending" | "success" | "error"
  const [submitStatus, setSubmitStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    // GSAP ScrollTrigger reveal for contact section
    const container = containerRef.current;
    if (container) {
      gsap.fromTo(
        container,
        { opacity: 0, scale: 0.92, filter: "blur(8px)" },
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitStatus !== "idle") return;

    setSubmitStatus("sending");

    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setTimeout(() => {
        setSubmitStatus("idle");
      }, 3000);
    }
  };

  const getButtonContent = () => {
    switch (submitStatus) {
      case "sending":
        return (
          <>
            <span>Sending...</span>
            <i className="fa-solid fa-spinner fa-spin ml-2"></i>
          </>
        );
      case "success":
        return (
          <>
            <span>Message Delivered!</span>
            <i className="fa-solid fa-check ml-2"></i>
          </>
        );
      case "error":
        return (
          <>
            <span>Error, Please Retry!</span>
            <i className="fa-solid fa-triangle-exclamation ml-2"></i>
          </>
        );
      default:
        return (
          <>
            <span>Send Message</span>
            <i className="fa-solid fa-paper-plane ml-2"></i>
          </>
        );
    }
  };

  const getButtonStyles = () => {
    switch (submitStatus) {
      case "sending":
        return { opacity: 0.7, pointerEvents: "none" as const };
      case "success":
        return {
          background: "linear-gradient(90deg, #22c55e, #16a34a, #22c55e)",
          borderColor: "#4ade80",
          pointerEvents: "none" as const,
        };
      case "error":
        return {
          background: "linear-gradient(90deg, #ef4444, #dc2626, #ef4444)",
          borderColor: "#f87171",
        };
      default:
        return {};
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container" ref={containerRef}>
        <h2 className="section-title">
          Get In Touch - <span className="purple-text">Ask Me Anything!</span>
        </h2>
        <h4 className="contact-note">
          Ready to collaborate or have a project in mind?
          <br /> I&apos;m always open to new opportunities and interesting conversations.
        </h4>
        <div className="contact-card">
          <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder=" "
                autoComplete="off"
                value={formData.name}
                onChange={handleChange}
              />
              <label htmlFor="name">Name</label>
              <i className="fa-solid fa-user input-icon"></i>
            </div>
            <div className="form-group">
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder=" "
                autoComplete="off"
                value={formData.email}
                onChange={handleChange}
              />
              <label htmlFor="email">Email</label>
              <i className="fa-solid fa-envelope input-icon"></i>
            </div>
            <div className="form-group">
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder=" "
                value={formData.message}
                onChange={handleChange}
              />
              <label htmlFor="message">Message</label>
              <i className="fa-solid fa-comment input-icon"></i>
            </div>
            <button
              type="submit"
              className="btn-resume btn-submit cursor-pointer"
              style={getButtonStyles()}
            >
              {getButtonContent()}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
