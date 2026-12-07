import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SELECTOR =
  ".skill-card, .timeline-item, .cert-card, .reveal, .reveal-scale, .project-card:not([data-reveal])";

/**
 * Page-level reveal for static section cards.
 * Project cards with data-reveal manage their own visibility via useReveal.
 * MutationObserver picks up nodes that mount after the initial scan.
 */
export function useScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const observed = new WeakSet();
    let skillI = 0;
    let certI = 0;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    function bind(el) {
      if (observed.has(el)) return;
      observed.add(el);

      el.classList.remove("visible");
      if (el.classList.contains("skill-card")) {
        el.style.transitionDelay = (skillI++ % 6) * 0.07 + "s";
      }
      if (el.classList.contains("timeline-item")) el.style.transitionDelay = "0s";
      if (el.classList.contains("cert-card")) {
        el.style.transitionDelay = (certI++ % 4) * 0.09 + "s";
      }

      observer.observe(el);
    }

    function scan() {
      document.querySelectorAll(SELECTOR).forEach(bind);
    }

    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mo.disconnect();
    };
  }, [pathname]);
}
