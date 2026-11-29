/* Fonts, theme colours, keyframes and the faint vertical background lines. */
export function GlobalStyles() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        html { scroll-behavior: auto; }
        .gp-root { --bg:#DDE3EB; --bg2:#D2D9E3; --surf:#E8ECF2; --fg:#3A0F34; --mut:#6d5568; --mut2:#4f2d4a; --acc:#EAAA00; --acc-t:#8f6400; --line:rgba(58,15,52,0.14); --line2:rgba(58,15,52,0.26); --line3:rgba(58,15,52,0.5); --tint:rgba(58,15,52,0.06); --tint2:rgba(58,15,52,0.11); }
        .gp-dark { color: var(--fg); --bg:#3A0F34; --bg2:#2d0b28; --surf:#4a1b43; --fg:#DDE3EB; --mut:#a99bb0; --mut2:#c8c1d0; --acc:#EAAA00; --acc-t:#EAAA00; --line:rgba(221,227,235,0.14); --line2:rgba(221,227,235,0.26); --line3:rgba(221,227,235,0.5); --tint:rgba(221,227,235,0.07); --tint2:rgba(221,227,235,0.13); }
        .font-sans { font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }
        .font-display { font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace; }
        @keyframes gp-bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-9px); } }
        .gp-bob { animation: gp-bob var(--d, 5s) ease-in-out var(--dl, 0s) infinite; }
        @keyframes gp-fly { 0% { transform: translate(0,0); } 25% { transform: translate(var(--x1),var(--y1)); } 50% { transform: translate(var(--x2),var(--y2)); } 75% { transform: translate(var(--x3),var(--y3)); } 100% { transform: translate(0,0); } }
        @keyframes gp-glow { 0%,100% { opacity: 0.12; } 50% { opacity: 1; } }
        .gp-fly { position: absolute; border-radius: 9999px; background: #FFE27A; box-shadow: 0 0 6px 2px rgba(255,214,90,0.85), 0 0 16px 5px rgba(234,170,0,0.45); animation: gp-fly var(--fd,20s) ease-in-out var(--fl,0s) infinite, gp-glow var(--gd,3s) ease-in-out var(--fl,0s) infinite; }
        @media (prefers-reduced-motion: reduce) { .gp-bob { animation: none; } .gp-flies { display: none; } }
      `}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage: "linear-gradient(to right, var(--line) 1px, transparent 1px)",
          backgroundSize: "12.5% 100%",
        }}
      />
    </>
  );
}
