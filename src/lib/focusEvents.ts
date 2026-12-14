export type FocusSectionId = "systems" | "dossier" | "contact";

export interface FocusSectionDetail {
  readonly sectionId: FocusSectionId;
  readonly tabId?: string;
}

export const FOCUS_SECTION_EVENT = "portfolio:focus-section";

export function dispatchFocusSection(detail: FocusSectionDetail): void {
  if (typeof window === "undefined") {
    return;
  }
  window.dispatchEvent(
    new CustomEvent<FocusSectionDetail>(FOCUS_SECTION_EVENT, { detail })
  );
}
