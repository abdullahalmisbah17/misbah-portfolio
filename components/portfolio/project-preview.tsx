"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";

type ProjectPreviewProps = {
  src?: string | null;
  alt: string;
};

export default function ProjectPreview({ src, alt }: ProjectPreviewProps) {
  const [imageError, setImageError] = useState(false);
  const [scrollDistance, setScrollDistance] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const updateScrollDistance = useCallback(() => {
    const container = containerRef.current;
    const image = imageRef.current;

    if (!container || !image) return;

    const distance =
      image.getBoundingClientRect().height -
      container.getBoundingClientRect().height;

    setScrollDistance(Math.max(0, distance));
  }, []);

  return (
    <div
      ref={containerRef}
      className="project-preview group relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#101813]"
    >
      {src && !imageError ? (
        <div className="absolute inset-0">
          <Image
            ref={imageRef}
            src={src}
            alt={alt}
            width={1200}
            height={3000}
            unoptimized
            onLoad={updateScrollDistance}
            onError={() => setImageError(true)}
            className="project-preview-image block h-auto w-full"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            style={
              {
                "--scroll-distance": `${scrollDistance}px`,
              } as React.CSSProperties
            }
          />
        </div>
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <span className="text-sm text-emerald-400/70">Project Preview</span>
        </div>
      )}

      <style jsx>{`
        .project-preview-image {
          transform: translateY(0);
          transition: transform 4s linear;
          will-change: transform;
        }

        .project-preview:hover .project-preview-image {
          transform: translateY(calc(-1 * var(--scroll-distance)));
        }

        @media (prefers-reduced-motion: reduce) {
          .project-preview-image {
            transition: none;
          }
        }
      `}</style>
    </div>
  );
}
