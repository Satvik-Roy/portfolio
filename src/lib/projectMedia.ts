import fs from "node:fs";
import path from "node:path";
import type { FlagshipSlug } from "@/data/projects";

export type ProjectMediaMap = Record<FlagshipSlug, string | null>;

const PROJECT_MEDIA_CANDIDATES: Record<FlagshipSlug, string> = {
  crucible: "crucible-demo.png",
  swifttrack: "swifttrack-demo.gif",
};

export function getProjectMediaMap(): ProjectMediaMap {
  const projectsDir = path.join(process.cwd(), "public", "projects");

  const resolveCandidate = (slug: FlagshipSlug): string | null => {
    const filename = PROJECT_MEDIA_CANDIDATES[slug];
    const absolutePath = path.join(projectsDir, filename);
    return fs.existsSync(absolutePath) ? `/projects/${filename}` : null;
  };

  return {
    crucible: resolveCandidate("crucible"),
    swifttrack: resolveCandidate("swifttrack"),
  };
}
