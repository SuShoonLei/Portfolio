import { useState, useEffect, useRef } from "react";
import { SpiralHoverAnchor } from "../SpiralHoverWrap.jsx";
import BranchedNav from "./BranchedNav.jsx";

const DESKTOP_MQ = "(min-width: 901px)";

export function Nav({ scrolled }) {
  const [open, setOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(DESKTOP_MQ).matches : true
  );
  const navRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_MQ);
    const onChange = () => {
      setIsDesktop(mq.matches);
      if (mq.matches) setOpen(false);
    };
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Slim header height only (logo row) for sticky chips / section padding
  useEffect(() => {
    const el = navRef.current;
    if (!el) return;

    const setNavH = () => {
      document.documentElement.style.setProperty("--nav-h", `${el.offsetHeight}px`);
    };
    setNavH();
    const ro = new ResizeObserver(setNavH);
    ro.observe(el);
    window.addEventListener("resize", setNavH);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", setNavH);
    };
  }, []);

  function close() {
    setOpen(false);
  }

  return (
    <>
      <div
        className={`nav-backdrop${open ? " open" : ""}`}
        onClick={close}
        aria-hidden={!open}
      />
      <nav ref={navRef} className={scrolled ? "scrolled" : ""}>
        <SpiralHoverAnchor
          to="/"
          className="nav-logo"
          canvasW={200}
          canvasH={44}
          starCount={220}
          onClick={close}
        >
          Su <span>✦</span>
        </SpiralHoverAnchor>
        {!isDesktop && (
          <button
            type="button"
            className={`nav-toggle${open ? " open" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(o => !o)}
          >
            <span /><span /><span />
          </button>
        )}
        {!isDesktop && (
          <div className={`nav-links${open ? " open" : ""}`}>
            <BranchedNav onNavigate={close} />
          </div>
        )}
      </nav>
      {isDesktop && (
        <aside className="nav-rail" aria-label="Site navigation">
          <BranchedNav />
        </aside>
      )}
    </>
  );
}
