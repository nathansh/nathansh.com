// SectionScroller owns the scrolling; links reach it through here so a click acts at once,
// without waiting for the router to report the new path.
let handler: ((slug: string) => void) | null = null;

export const registerNavigator = (fn: ((slug: string) => void) | null) => {
  handler = fn;
};

// False when no scroller is mounted, so the caller can fall back to a normal navigation.
export const goToSection = (slug: string) => {
  if (!handler) return false;
  handler(slug);
  return true;
};
