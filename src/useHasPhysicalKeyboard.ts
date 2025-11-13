import { computed, ref } from "vue";
import { useMediaQuery, useEventListener } from "@vueuse/core";

/**
 * Heuristic "has physical keyboard" detection.
 *
 * - True if:
 *   - device has a fine pointer OR can hover (desktop-ish), OR
 *   - we have seen "desktop-only" keys like Ctrl, Alt, F1–F12, etc.
 *
 * ⚠️ Not 100% accurate – the web platform doesn't expose real keyboard presence.
 */
export function useHasPhysicalKeyboard() {
  // Heuristic 1: pointer/hover media queries (desktop-ish devices)
  const anyFinePointer = useMediaQuery("(any-pointer: fine)");
  const anyHover = useMediaQuery("(any-hover: hover)");

  // Heuristic 2: we've seen "desktop-ish" key events at least once
  const sawDesktopOnlyKey = ref(false);

  const desktopOnlyKeySet = new Set<string>([
    "Alt",
    "AltGraph",
    "Control",
    "Meta",
    "OS",
    "Fn",
    "FnLock",
    "NumLock",
    "ScrollLock",
    "Pause",
    "PrintScreen",
    // Function keys
    "F1",
    "F2",
    "F3",
    "F4",
    "F5",
    "F6",
    "F7",
    "F8",
    "F9",
    "F10",
    "F11",
    "F12",
  ]);

  useEventListener(window, "keydown", (e: KeyboardEvent) => {
    if (desktopOnlyKeySet.has(e.key)) {
      sawDesktopOnlyKey.value = true;
    }
  });

  const hasPhysicalKeyboard = computed(
    () => anyFinePointer.value || anyHover.value || sawDesktopOnlyKey.value
  );

  // Optional additional signal: “likely virtual-only”
  const likelyVirtualOnly = computed(
    () => !anyFinePointer.value && !anyHover.value && !sawDesktopOnlyKey.value
  );

  return {
    hasPhysicalKeyboard, // boolean (heuristic)
    likelyVirtualOnly, // boolean (heuristic)
    anyFinePointer, // expose raw signals if you want
    anyHover,
    sawDesktopOnlyKey,
  };
}
