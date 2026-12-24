"use client";

import { useState } from "react";

const technologies = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "Tailwind CSS",
  "React.js",
  "Next.js",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "MongoDB",
  "Supabase",
  "Git",
  "GitHub",
  "Zustand",
  "Zod",
  "Better Auth",
  "Cloudinary",
  "Nodemailer",
  "SSLCommerz",
  "WordPress",
];

export default function TechnologyMarquee() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className="technology-marquee-section">
      <button
        type="button"
        onClick={() => setIsPaused((prev) => !prev)}
        aria-label={
          isPaused ? "Resume technology marquee" : "Pause technology marquee"
        }
        aria-pressed={isPaused}
        title={isPaused ? "Click to resume" : "Click to pause"}
        className="technology-marquee-button"
      >
        <div
          className={`technology-marquee-track ${isPaused ? "is-paused" : ""}`}
        >
          {[0, 1].map((group) => (
            <div
              key={group}
              className="technology-marquee-group"
              aria-hidden={group === 1}
            >
              {technologies.map((tech) => (
                <span
                  key={`${group}-${tech}`}
                  className="technology-marquee-item"
                >
                  {tech}
                  <span className="technology-marquee-dot" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </button>
    </section>
  );
}
