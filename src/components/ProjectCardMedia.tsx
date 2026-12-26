"use client";

import React from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import type { FlagshipSlug } from "@/data/projects";
import { CrucibleSchematicSvg, SwiftTrackSchematicSvg } from "./ProjectSchematics";

interface ProjectCardMediaProps {
  readonly slug: FlagshipSlug;
  readonly name: string;
  readonly mediaSrc: string | null;
}

export function ProjectCardMedia({
  slug,
  name,
  mediaSrc,
}: ProjectCardMediaProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  if (mediaSrc) {
    return (
      <div className="border border-border bg-bg p-2">
        <Image
          src={mediaSrc}
          alt={`${name} live operational runtime preview`}
          width={1200}
          height={675}
          unoptimized
          data-testid={`project-card-media-${slug}`}
          className="w-full h-56 sm:h-64 object-cover object-top block border border-border/50"
        />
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
