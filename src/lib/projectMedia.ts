import fs from "node:fs";
import path from "node:path";
import type { FlagshipSlug } from "@/data/projects";

export type ProjectMediaMap = Record<FlagshipSlug, string | null>;

const PROJECT_MEDIA_CANDIDATES: Record<FlagshipSlug, readonly string[]> = {
  crucible: ["crucible-demo.gif", "crucible-demo.png"],
  swifttrack: ["swifttrack-demo.gif", "swifttrack-demo.png"],
};

export function getProjectMediaMap(): ProjectMediaMap {
  const projectsDir = path.join(process.cwd(), "public", "projects");

  const resolveCandidate = (slug: FlagshipSlug): string | null => {
    for (const filename of PROJECT_MEDIA_CANDIDATES[slug]) {
      const absolutePath = path.join(projectsDir, filename);
      if (fs.existsSync(absolutePath)) {
        return `/projects/${filename}`;
      }
    }
    return null;
  };

  return {
    crucible: resolveCandidate("crucible"),
    swifttrack: resolveCandidate("swifttrack"),
  };
}
