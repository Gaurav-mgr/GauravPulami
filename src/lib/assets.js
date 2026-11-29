export const toAssets = (mod) =>
  Object.entries(mod).map(([path, url]) => ({
    url,
    stem: path.split("/").pop().replace(/\.[^.]+$/, ""),
  }));

export const slug = (t) => String(t || "").toLowerCase().replace(/[^a-z0-9]/g, "");

export function pickAsset(list, wanted, title) {
  const w = slug(wanted);
  const t = slug(title);
  const hit =
    (w && list.find((a) => slug(a.stem) === w)) ||
    list.find((a) => slug(a.stem) === t) ||
    list.find((a) => t.length > 2 && slug(a.stem).length > 2 && (slug(a.stem).includes(t) || t.includes(slug(a.stem))));
  return hit ? hit.url : null;
}
