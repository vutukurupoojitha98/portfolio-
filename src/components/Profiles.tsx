"use client";

import { useEffect, useRef } from "react";

export default function Profiles() {
  const avatarRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const avatar = avatarRef.current;
    if (!avatar) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = avatar.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      avatar.style.setProperty("--mouse-x", `${x}px`);
      avatar.style.setProperty("--mouse-y", `${y}px`);
    };

    avatar.addEventListener("mousemove", handleMouseMove);

    // Conic border animation angle
    let angleVal = 0;
    const interval = setInterval(() => {
      angleVal = (angleVal + 1) % 360;
      avatar.style.setProperty("--angle", `${angleVal}deg`);
      
      const cards = gridRef.current?.querySelectorAll(".profile-card");
      cards?.forEach((card) => {
        (card as HTMLElement).style.setProperty("--angle", `${angleVal}deg`);
      });
    }, 15);

    return () => {
      avatar.removeEventListener("mousemove", handleMouseMove);
      clearInterval(interval);
    };
  }, []);

  return (
    <section className="profiles-section" id="profiles">
      <h2 className="section-title">
        Web Presence - <span className="purple-text">Dev Network!</span>
      </h2>
      <div className="profile-header">
        <div className="profile-img-main" ref={avatarRef}>
          <img src="/portfolio_assests/Professional_Picture.jpg" alt="Poojitha Vutukuru" />
        </div>
        <div className="profile-text">
          <p className="purple-text">@poojithavutukuru</p>
        </div>
      </div>

      <div className="profiles-grid" ref={gridRef}>
        <a
          href="https://linkedin.com/in/poojithavutukuru"
          target="_blank"
          rel="noopener noreferrer"
          className="profile-card"
        >
          <div className="profile-icon">
            <i className="fa-brands fa-linkedin" style={{ color: "#0077b5" }}></i>
          </div>
          <div className="profile-info">
            <h3>LinkedIn</h3>
            <p>Connect</p>
          </div>
        </a>

        <a
          href="https://github.com/poojithavutukuru"
          target="_blank"
          rel="noopener noreferrer"
          className="profile-card"
        >
          <div className="profile-icon">
            <i className="fa-brands fa-github" style={{ color: "#fff" }}></i>
          </div>
          <div className="profile-info">
            <h3>GitHub</h3>
            <p>Commit</p>
          </div>
        </a>

        <a
          href="https://leetcode.com/poojithavutukuru"
          target="_blank"
          rel="noopener noreferrer"
          className="profile-card"
        >
          <div className="profile-icon">
            <i className="devicon-leetcode-plain colored"></i>
          </div>
          <div className="profile-info">
            <h3>LeetCode</h3>
            <p>Compete</p>
          </div>
        </a>

        <a
          href="https://hackerrank.com/poojithavutukuru"
          target="_blank"
          rel="noopener noreferrer"
          className="profile-card"
        >
          <div className="profile-icon">
            <i className="fa-brands fa-hackerrank" style={{ color: "#2ec866" }}></i>
          </div>
          <div className="profile-info">
            <h3>HackerRank</h3>
            <p>Code</p>
          </div>
        </a>
      </div>
      <br />
      <p className="profile-note">
        You can explore further by clicking on any of the profile cards above!
      </p>
    </section>
  );
}
