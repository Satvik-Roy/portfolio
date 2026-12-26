"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import type { FlagshipSlug } from "@/data/projects";
import type { ProjectMedia } from "@/lib/projectMediaTypes";
import { CrucibleSchematicSvg, SwiftTrackSchematicSvg } from "./ProjectSchematics";

interface ProjectCardMediaProps {
  readonly slug: FlagshipSlug;
  readonly name: string;
  readonly media: ProjectMedia | null;
  readonly variant?: "card" | "caseStudy";
  readonly alt?: string;
}

export function ProjectCardMedia({
  slug,
  name,
  media,
  variant = "card",
  alt,
}: ProjectCardMediaProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const hasVideo = Boolean(media?.mp4 || media?.webm);
  const staticPoster = media?.poster ?? media?.fallbackImg ?? null;
  const isCaseStudy = variant === "caseStudy";

  const frameClass = isCaseStudy
    ? "aspect-video w-full h-full object-cover object-top block border border-border/50"
    : "w-full h-56 sm:h-64 object-cover object-top block border border-border/50";

  useEffect(() => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion || !hasVideo) {
      return;
    }

    let isIntersecting = false;

    const syncPlayback = () => {
      if (isIntersecting && !document.hidden) {
        const playPromise = video.play();
        if (playPromise) {
          playPromise.catch(() => {
            // Autoplay may be blocked by browser policy; poster stays visible
          });
        }
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isIntersecting = entries.some((entry) => entry.isIntersecting);
        syncPlayback();
      },
      { threshold: 0.15 }
    );

    observer.observe(video);
    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, [hasVideo, prefersReducedMotion]);

  // Under prefers-reduced-motion: render strictly the static poster image (no autoplay video)
  if (prefersReducedMotion && staticPoster) {
    return (
      <div className="border border-border bg-bg p-2">
        <div className={isCaseStudy ? "aspect-video w-full overflow-hidden" : "h-56 sm:h-64 w-full overflow-hidden"}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={staticPoster}
            alt={alt ?? `${name} runtime dashboard preview`}
            width={1280}
            height={720}
            loading={isCaseStudy ? "eager" : "lazy"}
            data-testid={`project-card-poster-${slug}`}
            className={frameClass}
          />
        </div>
      </div>
    );
  }

  if (hasVideo) {
    return (
      <div className="border border-border bg-bg p-2">
        <div className={isCaseStudy ? "aspect-video w-full overflow-hidden bg-surface" : "h-56 sm:h-64 w-full overflow-hidden bg-surface"}>
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={staticPoster ?? undefined}
            width={1280}
            height={720}
            aria-label={alt ?? `${name} runtime capture video`}
            data-testid={`project-card-video-${slug}`}
            className={frameClass}
          >
            {media?.webm && <source src={media.webm} type="video/webm" />}
            {media?.mp4 && <source src={media.mp4} type="video/mp4" />}
          </video>
        </div>
      </div>
    );
  }

  if (staticPoster) {
    return (
      <div className="border border-border bg-bg p-2">
        <div className={isCaseStudy ? "aspect-video w-full overflow-hidden" : "h-56 sm:h-64 w-full overflow-hidden"}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={staticPoster}
            alt={alt ?? `${name} runtime capture preview`}
            width={1280}
            height={720}
            loading={isCaseStudy ? "eager" : "lazy"}
            data-testid={`project-card-media-${slug}`}
            className={frameClass}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="border border-border bg-bg p-3 sm:p-4 min-h-[224px] sm:h-64 flex items-center justify-center sm:overflow-hidden">
      <div className="w-full sm:max-w-[540px]">
        {slug === "crucible" ? (
          <CrucibleSchematicSvg reducedMotion={prefersReducedMotion} />
        ) : (
          <SwiftTrackSchematicSvg reducedMotion={prefersReducedMotion} />
        )}
      </div>
    </div>
  );
}
