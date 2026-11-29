import { toAssets, slug } from "../../lib/assets";

const ABOUT_ITEM_FILES = {
  watch: "watch",
  headphones: "headphones",
  sunglasses: "sunglasses",
};

const ABOUT_ITEM_URLS = toAssets(
  import.meta.glob("../../assets/about-items/*.{png,jpg,jpeg,webp,avif,gif,svg}", { eager: true, query: "?url", import: "default" })
);

const aboutItemUrl = (name) => {
  const want = slug(ABOUT_ITEM_FILES[name] || name);
  return ABOUT_ITEM_URLS.find((a) => slug(a.stem) === want)?.url ?? null;
};

const ABOUT_ITEMS = [
  { name: "watch", anchor: "head", pos: { left: "30%", top: -60 }, w: 86, ratio: "1 / 1", tilt: 0, d: 5.5 },
  { name: "headphones", anchor: "head", pos: { left: "75%", top: 0 }, w: 136, ratio: "1 / 1", tilt: 14, d: 6.5 },
  { name: "sunglasses", anchor: "foot", pos: { left: "40%", top: 70 }, w: 170, ratio: "1 / 1", tilt: -18, d: 6 },
];

function AboutItem({ it, i, style }) {
  const url = aboutItemUrl(it.name);
  return (
    <div
      className="gp-bob pointer-events-none absolute"
      style={{ ...style, width: it.w, translate: "-50% -50%", rotate: `${it.tilt}deg`, "--d": `${it.d}s`, "--dl": `${-i * 1.3}s` }}
    >
      {url ? (
        <img src={url} alt="" draggable="false" className="block h-auto w-full select-none" />
      ) : (
        <div
          className="grid w-full place-items-center rounded-xl border-2 border-dashed border-[var(--acc)] bg-[var(--acc)]/10 font-mono text-[10px] uppercase tracking-wider text-[color:var(--acc)]"
          style={{ aspectRatio: it.ratio }}
        >
          {it.name}
        </div>
      )}
    </div>
  );
}

export const AboutItemGroup = ({ anchor }) => (
  <div aria-hidden="true" className={`pointer-events-none absolute left-0 w-full sm:hidden ${anchor === "foot" ? "top-full h-0" : "top-0 h-full"}`}>
    {ABOUT_ITEMS.map((it, i) => (it.anchor === anchor ? <AboutItem key={it.name} it={it} i={i} style={it.pos} /> : null))}
  </div>
);
