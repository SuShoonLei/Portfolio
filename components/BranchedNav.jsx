import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { NAV_LINKS } from "../data/portfolio.js";
import "./BranchedNav.css";

const PAD = 6;
const MARK = 16;

/**
 * Branched tree nav — visual style from React Bits BranchedMenu.
 * Links/labels/order come from NAV_LINKS only (no invented pages).
 */
export default function BranchedNav({ onNavigate, className = "" }) {
  const { pathname } = useLocation();
  const links = NAV_LINKS;
  const active = links.find(([to]) => pathname === to || pathname.startsWith(`${to}/`))?.[0] ?? "";

  // Drawer hosts the tree with overflow; keep open when a route is active.
  const [open, setOpen] = useState(true);
  const navRef = useRef(null);
  const headRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    if (active) setOpen(true);
  }, [active]);

  const markerShown = Boolean(active) && open;

  useLayoutEffect(() => {
    const place = glide => {
      const m = markerRef.current;
      const el = headRef.current;
      if (!m) return;
      const on = markerShown && el;
      if (!glide) m.style.transition = "none";
      if (on) m.style.top = `${el.offsetTop + (el.offsetHeight - MARK) / 2}px`;
      m.toggleAttribute("data-on", Boolean(on));
      if (!glide) {
        void m.offsetHeight;
        m.style.transition = "";
      }
    };
    place(true);
    let first = true;
    const ro = new ResizeObserver(() => {
      if (first) {
        first = false;
        return;
      }
      place(false);
    });
    if (navRef.current) ro.observe(navRef.current);
    return () => ro.disconnect();
  }, [markerShown, open, links.length, pathname]);

  const rowHeight = 36;
  const indent = 40;
  const trunk = 14;
  const radius = 10;
  const r = Math.min(radius, rowHeight / 2 - 2);
  const endX = indent - 8;
  const rowY = k => PAD + k * rowHeight + rowHeight / 2;
  const branch = k => `M ${trunk} ${rowY(k) - r} A ${r} ${r} 0 0 0 ${trunk + r} ${rowY(k)} H ${endX}`;
  const reach = k => `M ${trunk} 0 V ${rowY(k) - r} A ${r} ${r} 0 0 0 ${trunk + r} ${rowY(k)} H ${endX}`;
  const length = k => rowY(k) - r + (Math.PI * r) / 2 + (endX - trunk - r);
  const bodyH = PAD * 2 + links.length * rowHeight;

  return (
    <div
      ref={navRef}
      className={`branched-nav${className ? ` ${className}` : ""}`}
      role="navigation"
      aria-label="Site"
    >
      <span ref={markerRef} className="branched-nav__marker" aria-hidden="true" />
      <div className="branched-nav__section" data-open={open ? "" : undefined}>
        <button
          ref={headRef}
          type="button"
          className="branched-nav__head"
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
        >
          Su <span className="branched-nav__head-mark">✦</span>
        </button>
        <div className="branched-nav__body">
          <div className="branched-nav__fold">
            <div className="branched-nav__tree" style={{ height: bodyH }}>
              <svg className="branched-nav__lines" width={indent} height={bodyH} aria-hidden="true">
                <path className="branched-nav__base" d={`M ${trunk} 0 V ${rowY(links.length - 1) - r}`} />
                {links.map(([to], k) => (
                  <path key={`base-${to}`} className="branched-nav__base" d={branch(k)} />
                ))}
                {links.map(([to], k) => (
                  <path
                    key={`reach-${to}`}
                    className="branched-nav__reach"
                    d={reach(k)}
                    style={{
                      strokeDasharray: length(k),
                      strokeDashoffset: to === active ? 0 : length(k),
                    }}
                  />
                ))}
              </svg>
              {links.map(([to, label]) => {
                const isActive = to === active;
                return (
                  <NavLink
                    key={to}
                    to={to}
                    className="branched-nav__item"
                    aria-current={isActive ? "page" : undefined}
                    data-active={isActive ? "" : undefined}
                    tabIndex={open ? 0 : -1}
                    onClick={() => {
                      setOpen(true);
                      onNavigate?.();
                    }}
                  >
                    <span className="branched-nav__label">{label}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
