"use client";

import { useEffect, useRef, useState } from "react";
import {
  FOCUS_SECTION_EVENT,
  type FocusSectionDetail,
  type FocusSectionId,
} from "./focusEvents";

export function useFocusFlash(
  sectionId: FocusSectionId,
  onFocusDetail?: (detail: FocusSectionDetail) => void
): boolean {
  const [flashing, setFlashing] = useState<boolean>(false);
  const callbackRef = useRef(onFocusDetail);
  const timerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    callbackRef.current = onFocusDetail;
  }, [onFocusDetail]);

  useEffect(() => {
    const handleFocus = (event: Event) => {
      const customEvent = event as CustomEvent<FocusSectionDetail>;
      const detail = customEvent.detail;
      if (!detail || detail.sectionId !== sectionId) {
        return;
      }

      callbackRef.current?.(detail);

      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }

      setFlashing(false);
      rafRef.current = window.requestAnimationFrame(() => {
        setFlashing(true);
        rafRef.current = null;
        timerRef.current = window.setTimeout(() => {
          setFlashing(false);
          timerRef.current = null;
        }, 1150);
      });
    };

    window.addEventListener(FOCUS_SECTION_EVENT, handleFocus);
    return () => {
      window.removeEventListener(FOCUS_SECTION_EVENT, handleFocus);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [sectionId]);

  return flashing;
}
