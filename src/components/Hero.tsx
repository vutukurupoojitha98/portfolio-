"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const typingTextRef = useRef<HTMLSpanElement>(null);
  
  // Custom Character-by-Character Typing State
  const [typedText, setTypedText] = useState("");
  
  useEffect(() => {
    // GSAP Intro Entrance Timeline
    const subTitle = containerRef.current?.querySelector(".sub-title");
    const yearText = containerRef.current?.querySelector(".year");
    const mainTitle = containerRef.current?.querySelector(".main-title");
    const connectBtn = containerRef.current?.querySelector(".hero-buttons .btn-resume:first-child");
    const resumeBtn = containerRef.current?.querySelector(".hero-buttons .btn-resume:last-child");

    if (subTitle && yearText && mainTitle && connectBtn && resumeBtn) {
      const tl = gsap.timeline({ defaults: { ease: "power2.out", duration: 1 } });
      
      tl.fromTo(subTitle, { opacity: 0, y: 20 }, { opacity: 1, y: 0 })
        .fromTo(yearText, { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, "-=0.5")
        .fromTo(mainTitle, { opacity: 0, scale: 0.9, y: 20 }, { opacity: 1, scale: 1, y: 0 }, "-=0.5")
        .fromTo(connectBtn, { opacity: 0, x: -50 }, { opacity: 1, x: 0 }, "-=0.5")
        .fromTo(resumeBtn, { opacity: 0, x: 50 }, { opacity: 1, x: 0 }, "<");
    }

    // Typing loop
    const words = ["DEVELOPER", "ENGINEER", "PROGRAMMER", "ARCHITECT", "CODER"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId: NodeJS.Timeout;

    const type = () => {
      const currentWord = words[wordIndex];

      if (isDeleting) {
        setTypedText(currentWord.substring(0, charIndex - 1));
        charIndex--;
      } else {
        setTypedText(currentWord.substring(0, charIndex + 1));
        charIndex++;
      }

      let speed = isDeleting ? 60 : 100;

      if (!isDeleting && charIndex === currentWord.length) {
        speed = 1500; // Pause at the end of the word
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 500; // Pause before typing next word
      }

      timeoutId = setTimeout(type, speed);
    };

    type();

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <main className="hero" id="home" ref={containerRef}>
      {/* Floating background icons */}
      <div className="floating-icon icon-top-left">
        <i className="fa-solid fa-code"></i>
      </div>
      <div className="floating-icon icon-top-right">
        <i className="fa-solid fa-brain"></i>
      </div>
      <div className="floating-icon icon-bottom-left">
        <i className="fa-solid fa-trophy"></i>
      </div>
      <div className="floating-icon icon-bottom-right">
        <i className="fa-regular fa-lightbulb"></i>
      </div>

      <div className="content-wrapper">
        <h2 className="sub-title">Woah! You Landed on the Portfolio Website of The</h2>
        <br />
        <br />
        <h1 className="main-title">
          <span className="purple-text" ref={typingTextRef} id="typing-text">
            {typedText}
          </span>
        </h1>
        <br />
        <br />
        <h5 className="year">Poojitha Vutukuru | Senior Software Engineer</h5>
        <br />
        <div className="hero-buttons">
          <a
            href="https://linkedin.com/in/poojithavutukuru"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-connect btn-resume"
          >
            Let&apos;s Connect
          </a>
          <button
            onClick={onOpenResume}
            className="btn-resume"
          >
            View Resume
          </button>
        </div>
      </div>
    </main>
  );
}
