import { useState, useEffect } from "react";
import { prefersReduced } from "../lib/utils";

const ARC_QUERY = "(min-height: 420px)";

export function useArcMode() {
  const get = () =>
    typeof window !== "undefined" && window.matchMedia(ARC_QUERY).matches && !prefersReduced();
  const [on, setOn] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(ARC_QUERY);
    const h = () => setOn(get());
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);
  return on;
}
