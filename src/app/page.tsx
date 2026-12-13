import React from "react";
import { EngineeringWorkbench } from "@/components/EngineeringWorkbench";
import { Hero } from "@/components/Hero";
import { SelectedProjects } from "@/components/SelectedProjects";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedProjects />
      <EngineeringWorkbench />
    </>
  );
}
