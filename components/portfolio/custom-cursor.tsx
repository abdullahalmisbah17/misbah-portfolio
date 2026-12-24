"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");

    if (!media.matches) return;

    let mouseX = -100;
    let mouseY = -100;

    let ringX = -100;
    let ringY = -100;

    let animationFrame = 0;

    const handleMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      dotRef.current?.classList.add("visible");
      ringRef.current?.classList.add("visible");

      const target = event.target;

      const isHovering =
        target instanceof Element &&
        Boolean(
          target.closest(
            "a, button, [role='button'], input, textarea, select, label",
          ),
        );

      ringRef.current?.classList.toggle("hovering", isHovering);
    };

    const handleLeave = () => {
      ringRef.current?.classList.remove("visible");
      dotRef.current?.classList.remove("visible");
    };

    const handleEnter = () => {
      if (mouseX >= 0 && mouseY >= 0) {
        ringRef.current?.classList.add("visible");
        dotRef.current?.classList.add("visible");
      }
    };

    const animate = () => {
      // Smooth ring movement
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }

      // Dot follows mouse directly
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      cancelAnimationFrame(animationFrame);

      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="portfolio-cursor-ring" />

      <div ref={dotRef} className="portfolio-cursor-dot" />
    </>
  );
}
