import fs from "node:fs";
import path from "node:path";
import type { FlagshipSlug } from "@/data/projects";
import type { ProjectMedia, ProjectMediaMap } from "./projectMediaTypes";

export type { ProjectMedia, ProjectMediaMap };
export { hasRuntimeMedia } from "./projectMediaTypes";

interface MediaCandidates {
  readonly mp4: string;
  readonly webm: string;
  readonly poster: string;
  readonly fallbackImgs: readonly string[];
}

const PROJECT_MEDIA_CANDIDATES: Record<FlagshipSlug, MediaCandidates> = {
  crucible: {
    mp4: "crucible-demo.mp4",
    webm: "crucible-demo.webm",
    poster: "crucible-poster.webp",
    fallbackImgs: ["crucible-demo.png", "crucible-demo.gif"],
  },
  swifttrack: {
    mp4: "swifttrack-demo.mp4",
    webm: "swifttrack-demo.webm",
    poster: "swifttrack-poster.webp",
    fallbackImgs: ["swifttrack-demo.png", "swifttrack-demo.gif"],
  },
};

export function getProjectMediaMap(): ProjectMediaMap {
  const projectsDir = path.join(process.cwd(), "public", "projects");

  const resolveIfExists = (filename: string): string | undefined => {
    const absolutePath = path.join(projectsDir, filename);
    return fs.existsSync(absolutePath) ? `/projects/${filename}` : undefined;
  };

  const resolveMedia = (slug: FlagshipSlug): ProjectMedia | null => {
    const candidates = PROJECT_MEDIA_CANDIDATES[slug];
    const mp4 = resolveIfExists(candidates.mp4);
    const webm = resolveIfExists(candidates.webm);
    const poster = resolveIfExists(candidates.poster);
    const fallbackImg = candidates.fallbackImgs
      .map(resolveIfExists)
      .find((entry): entry is string => Boolean(entry));

    if (!mp4 && !webm && !poster && !fallbackImg) {
      return null;
    }

    return {
      ...(mp4 ? { mp4 } : {}),
      ...(webm ? { webm } : {}),
      ...(poster ? { poster } : {}),
      ...(fallbackImg ? { fallbackImg } : {}),
    };
  };

  return {
    crucible: resolveMedia("crucible"),
    swifttrack: resolveMedia("swifttrack"),
  };
}
