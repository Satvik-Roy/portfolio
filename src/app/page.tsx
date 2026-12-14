import React from "react";
import { EngineeringWorkbench } from "@/components/EngineeringWorkbench";
import { Hero } from "@/components/Hero";
import { SelectedProjects } from "@/components/SelectedProjects";
import { getProjectMediaMap } from "@/lib/projectMedia";

export default function HomePage() {
  const mediaMap = getProjectMediaMap();

  return (
    <>
      <Hero mediaMap={mediaMap} />
      <SelectedProjects mediaMap={mediaMap} />
      <EngineeringWorkbench />
    </>
  );
}
