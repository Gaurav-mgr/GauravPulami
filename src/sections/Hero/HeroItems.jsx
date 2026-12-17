import { toAssets, slug } from "../../lib/assets";

const HERO_ITEM_FILES = {
  watch: "watch",
  headphones: "headphones",
  sunglasses: "sunglasses",
};

const HERO_ITEM_URLS = toAssets(
  import.meta.glob("../../assets/hero-items/*.{png,jpg,jpeg,webp,avif,gif,svg}", { eager: true, query: "?url", import: "default" })
);

const heroItemUrl = (name) => {
  const want = slug(HERO_ITEM_FILES[name] || name);
  return HERO_ITEM_URLS.find((a) => slug(a.stem) === want)?.url ?? null;
};

/* Each item's position and size per breakpoint.
   Write the classes out in full (no string building), or Tailwind won't generate them.
   Base = phones, sm = 640px+, lg = 1024px+, xl = 1280px+.
   "head" tops are measured down from the top of the group; "foot" tops are measured from the bottom edge, so use negative values to pull the item up. */
const HERO_ITEMS = [
  {
    name: "watch", anchor: "head", tilt: 0, d: 5.5, ratio: "1 / 1",
    cls: "left-[17%] top-[560px] w-[76px] sm:left-[22%] sm:top-[110px] sm:w-[110px] lg:left-[18%] lg:top-[220px] lg:w-[140px] xl:w-[170px]",
  },
  {
    name: "headphones", anchor: "head", tilt: 14, d: 6.5, ratio: "1 / 1",
    cls: "left-[76%] top-[580px] w-[136px] sm:left-[80%] sm:top-[140px] sm:w-[170px] lg:left-[77%] lg:top-[380px] lg:w-[210px] xl:w-[240px]",
  },
  // {
  //   name: "sunglasses", anchor: "foot", tilt: -18, d: 6, ratio: "1 / 1",
  //   cls: "left-[40%] top-[-70px] w-[170px] sm:left-[45%] sm:top-[-90px] sm:w-[200px] lg:left-[50%] lg:top-[-120px] lg:w-[250px] xl:w-[290px]",
  // },
];

function HeroItem({ it, i }) {
  const url = heroItemUrl(it.name);
  return (
    <div
      data-hero-items
      className={`gp-bob pointer-events-none absolute ${it.cls}`}
      style={{ translate: "-50% -50%", rotate: `${it.tilt}deg`, "--d": `${it.d}s`, "--dl": `${-i * 1.3}s` }}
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

export const HeroItemGroup = ({ anchor }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute left-0 z-30 w-full ${anchor === "foot" ? "top-full h-0" : "top-0 h-full"}`}
  >
    {HERO_ITEMS.map((it, i) => (it.anchor === anchor ? <HeroItem key={it.name} it={it} i={i} /> : null))}
  </div>
);
