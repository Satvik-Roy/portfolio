import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/CaseStudyView";
import { CrucibleSimLoader } from "@/components/CrucibleSimLoader";
import { SpatialGridSimLoader } from "@/components/SpatialGridSimLoader";
import { getCaseStudyBySlug } from "@/data/caseStudies";
import { flagshipProjects, getFlagshipBySlug } from "@/data/projects";
import { getProjectMediaMap } from "@/lib/projectMedia";

export function generateStaticParams(): Array<{ slug: string }> {
  return flagshipProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getFlagshipBySlug(slug);

  if (!project) {
    return {
      title: "Specification Not Found — Satvik Roy",
    };
  }

  const title = `${project.name} — ${project.tagline} | Satvik Roy`;
  const description = project.summary;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

async function CaseStudyContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getFlagshipBySlug(slug);

  if (!project) {
    notFound();
  }

  const caseStudy = getCaseStudyBySlug(project.slug);
  const mediaMap = getProjectMediaMap();

  return (
    <CaseStudyView
      project={project}
      caseStudy={caseStudy}
      media={mediaMap[project.slug]}
      simulator={
        project.slug === "crucible" ? (
          <CrucibleSimLoader />
        ) : (
          <SpatialGridSimLoader />
        )
      }
    />
  );
}

export default function WorkCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <CaseStudyContent params={params} />
    </Suspense>
  );
}
