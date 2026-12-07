import { useState, useEffect, useRef } from "react";
import { SpiralHoverAnchor } from "../SpiralHoverWrap.jsx";
import BranchedNav from "./BranchedNav.jsx";

export function Nav({ scrolled }) {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    function onResize() {
      if (window.innerWidth > 600) setOpen(false);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Publish header height (includes desktop tree) for sticky chips / section padding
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
      {/* Backdrop outside <nav> so it always covers the viewport */}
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
        <button
          type="button"
          className={`nav-toggle${open ? " open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
        >
          <span /><span /><span />
        </button>
        {/* Desktop: in-flow visible tree. Mobile: fixed drawer (see CSS).
            Mobile uses backdrop-filter:none on nav so fixed positioning works. */}
        <div className={`nav-links${open ? " open" : ""}`}>
          <BranchedNav onNavigate={close} />
        </div>
      </nav>
    </>
  );
}
