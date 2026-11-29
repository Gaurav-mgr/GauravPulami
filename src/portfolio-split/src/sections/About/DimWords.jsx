import { Fragment } from "react";

/* Splits a paragraph into words so scrolling can brighten them one by one. */
export function DimWords({ parts }) {
  return parts.map((part, pi) => {
    const bold = typeof part !== "string";
    const words = (bold ? part.b : part).split(" ");
    const spans = words.map((word, wi) => (
      <Fragment key={wi}>
        <span data-dim-word className={bold ? "underline" : undefined}>
          {word}
          {bold && wi < words.length - 1 ? " " : ""}
        </span>
        {bold ? "" : " "}
      </Fragment>
    ));
    return bold ? (
      <Fragment key={pi}>
        <strong className="text-inherit">{spans}</strong>{" "}
      </Fragment>
    ) : (
      <Fragment key={pi}>{spans}</Fragment>
    );
  });
}
