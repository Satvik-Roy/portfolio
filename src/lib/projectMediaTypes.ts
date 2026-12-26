import type { FlagshipSlug } from "@/data/projects";

export interface ProjectMedia {
  readonly mp4?: string;
  readonly webm?: string;
  readonly poster?: string;
  readonly fallbackImg?: string;
}

export type ProjectMediaMap = Record<FlagshipSlug, ProjectMedia | null>;

export function hasRuntimeMedia(media: ProjectMedia | null | undefined): boolean {
  return Boolean(media?.mp4 || media?.webm || media?.poster || media?.fallbackImg);
}
