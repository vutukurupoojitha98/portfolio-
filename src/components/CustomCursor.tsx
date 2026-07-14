"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const outline = outlineRef.current;
    if (!dot || !outline) return;

    const handleMouseMove = (e: MouseEvent) => {
      const posX = e.clientX;
      const posY = e.clientY;

      dot.style.left = `${posX}px`;
      dot.style.top = `${posY}px`;

      outline.animate(
        {
          left: `${posX}px`,
          top: `${posY}px`,
        },
        { duration: 500, fill: "forwards" }
      );
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Event delegation for interactable items
    const handleMouseEnter = () => outline.classList.add("hovered");
    const handleMouseLeave = () => outline.classList.remove("hovered");

    const addHoverListeners = () => {
      const interactables = document.querySelectorAll(
        "a, button, .floating-icon, .profile-card, .cert-overlay-link, [role='button']"
      );
      interactables.forEach((el) => {
        el.addEventListener("mouseenter", handleMouseEnter);
        el.addEventListener("mouseleave", handleMouseLeave);
      });
    };

    // Initialize listeners
    addHoverListeners();

    // Since the DOM might change dynamically (e.g. modals opening, list loads), 
    // we also run a MutationObserver to bind hover events to new elements.
    const observer = new MutationObserver(() => {
      addHoverListeners();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      observer.disconnect();
      const interactables = document.querySelectorAll(
        "a, button, .floating-icon, .profile-card, .cert-overlay-link, [role='button']"
      );
      interactables.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" ref={dotRef} data-cursor-dot />
      <div className="cursor-outline" ref={outlineRef} data-cursor-outline />
    </>
  );
}
