import { useEffect, useRef } from "react";

/**
 * Per-element scroll reveal. Safe for cards that mount after the initial page load
 * (filters, "Show more", client-side navigations).
 */
export function useReveal({
  threshold = 0.05,
  rootMargin = "48px 0px 48px 0px",
  fallbackMs = 1800,
} = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reveal = () => {
      el.classList.add("visible");
    };

    if (typeof IntersectionObserver === "undefined") {
      reveal();
      return;
    }

    const io = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal();
            io.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin }
    );

    io.observe(el);

    // Catch cards already in (or near) the viewport on mount — IO can miss a frame
    // after filter / expand remounts.
    const frame = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (rect.bottom > 0 && rect.top < vh) {
        reveal();
        io.unobserve(el);
      }
    });

    const fallback = window.setTimeout(reveal, fallbackMs);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(fallback);
      io.disconnect();
    };
  }, [threshold, rootMargin, fallbackMs]);

  return ref;
}
