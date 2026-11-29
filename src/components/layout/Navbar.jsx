import { useRef, useLayoutEffect, useState, useEffect } from "react";
import gsap from "gsap";
import { X, Menu } from "lucide-react";
import { prefersReduced } from "../../lib/utils";
import { NAV, PROFILE } from "../../data/profile";
import { goTo, goTop } from "../../lib/scroll";
import logo from "../../assets/Logo.svg";
import { GitHubIcon, LinkedInIcon } from "../ui/icons";

/* Desktop menu with one highlight that slides between links */
const NAV_SLIDE = "0.55s cubic-bezier(0.65, 0, 0.35, 1)"; // slide time and easing

function NavLinks({ active, onNav }) {
  const boxRef = useRef(null);
  const topRef = useRef(null);
  const shown = useRef(false);

  useLayoutEffect(() => {
    const box = boxRef.current;
    const top = topRef.current;
    const place = (animate) => {
      const link = box.querySelector(`a[data-nav-id="${active}"]`);
      if (!link || !link.offsetWidth) {
        // no active section (hero): fade the highlight away
        top.style.transition = animate ? "opacity 0.3s ease" : "none";
        top.style.opacity = "0";
        shown.current = false;
        return;
      }
      const left = link.getBoundingClientRect().left - box.getBoundingClientRect().left;
      const right = box.getBoundingClientRect().width - left - link.getBoundingClientRect().width;
      // slide only if the highlight is already showing; otherwise just fade in where it belongs
      const slide = animate && shown.current && !prefersReduced();
      top.style.transition = !animate ? "none" : slide ? `clip-path ${NAV_SLIDE}, opacity 0.3s ease` : "opacity 0.3s ease";
      top.style.clipPath = `inset(0px ${right}px 0px ${left}px round 4px)`;
      top.style.opacity = "1";
      shown.current = true;
    };
    place(true);
    // keep it lined up after window resizes and late font loading
    let width = box.offsetWidth;
    const ro = new ResizeObserver(() => {
      if (box.offsetWidth === width) return;
      width = box.offsetWidth;
      place(false);
    });
    ro.observe(box);
    return () => ro.disconnect();
  }, [active]);

  return (
    <div ref={boxRef} className="relative hidden md:block">
      <ul className="flex items-center gap-1">
        {NAV.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              data-nav-id={item.id}
              aria-current={active === item.id ? "true" : undefined}
              onClick={(e) => onNav(e, item.id)}
              className="block rounded px-4 py-2 text-sm font-semibold text-[color:var(--mut)] transition-colors hover:bg-[var(--tint)] hover:text-[color:var(--fg)]"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      {/* highlighted copy of the menu; only the part inside the sliding window is visible */}
      <div
        ref={topRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center gap-1 bg-[var(--fg)] text-[color:var(--bg)]"
        style={{ opacity: 0 }}
      >
        {NAV.map((item) => (
          <span key={item.id} className="block whitespace-nowrap px-4 py-2 text-sm font-semibold">
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Navbar({ active }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const el = menuRef.current;
    if (!el) return;
    gsap.to(el, { height: open ? "auto" : 0, duration: 0.45, ease: "power3.inOut" });
    if (open) {
      gsap.from(el.querySelectorAll("li"), {
        x: -24,
        opacity: 0,
        stagger: 0.06,
        duration: 0.4,
        delay: 0.15,
        clearProps: "transform,opacity",
        borderRadius: "20px"
      });
    }
  }, [open]);

  const handleNav = (e, id) => {
    e.preventDefault();
    setOpen(false);
    goTo(id);
  };

  return (
    <header
      data-nav
      className={`fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_80%,transparent)] text-[color:var(--fg)] backdrop-blur `}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
            goTop();
          }}
          className="group flex items-center gap-3 font-display text-base font-medium"
        >
          <img src={logo} alt="Logo" className="h-9 w-9" />
          <span className="hidden sm:inline hover:text-[var(--acc)] transition:color duration-[0.3s]">Gaurav Pulami</span>
        </a>

        <NavLinks active={active} onNav={handleNav} />

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hidden p-2 transition-colors hover:text-[var(--acc)] transition:color duration-[0.3s] sm:block"
          >
            <GitHubIcon />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="Linkedin"
            className="hidden p-2 transition-colors hover:text-[var(--acc)] transition:color duration-[0.3s] sm:block"
          >
            <LinkedInIcon />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="rounded-full border border-[var(--line2)] p-2 md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div ref={menuRef} style={{ height: 0 }} className="overflow-hidden border-[var(--line)] md:hidden">
        <ul className="space-y-1 px-5 pb-5 pt-1">
          {NAV.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => handleNav(e, item.id)}
                className={`block rounded-full border px-4 py-3 font-display text-base font-medium ${active === item.id
                  ? "border-[var(--line2)] bg-[var(--tint2)] text-[color:var(--fg)]"
                  : "border-transparent text-[color:var(--mut)]"
                  }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
