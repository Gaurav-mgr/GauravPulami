export const PLACEHOLDER_BG = [
  "linear-gradient(135deg,#3A0F34,#6b2a62)",
  "linear-gradient(135deg,#EAAA00,#f3cf63)",
  "linear-gradient(135deg,#a99bb0,#DDE3EB)",
  "linear-gradient(135deg,#4a1b43,#EAAA00)",
];

export function DesignFace({ d, i, alt }) {
  if (d.url) {
    return <img src={d.url} alt={alt ? d.stem : ""} draggable="false" className="h-full w-full object-fit" />;
  }
  return (
    <div
      className="grid h-full w-full place-items-center font-display text-3xl font-semibold text-[#DDE3EB]"
      style={{ background: PLACEHOLDER_BG[i % PLACEHOLDER_BG.length] }}
    >
      {String(i + 1).padStart(2, "0")}
    </div>
  );
}
