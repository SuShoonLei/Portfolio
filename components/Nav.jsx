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

  // Publish header height so sticky chips / section padding clear the fixed nav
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
      {/* Backdrop + drawer sit outside <nav> so backdrop-filter on nav
          does not become their containing block (full-viewport fixed). */}
      <div
        className={`nav-backdrop${open ? " open" : ""}`}
        onClick={close}
        aria-hidden={!open}
      />
      <div className={`nav-links${open ? " open" : ""}`}>
        <BranchedNav onNavigate={close} />
      </div>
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
      </nav>
    </>
  );
}
