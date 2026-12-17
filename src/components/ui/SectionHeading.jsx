import { Fragment } from "react";

export function Words({ parts }) {
  const list = Array.isArray(parts) ? parts : [parts];
  return list.flatMap((part, pi) => {
    const text = typeof part === "string" ? part : part.text;
    const cls = typeof part === "string" ? "" : part.cls;
    return text
      .split(" ")
      .filter(Boolean)
      .map((word, wi) => (
        <Fragment key={`${pi}-${wi}`}>
          <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <span className={`gp-word inline-block will-change-transform ${cls}`}>{word}</span>
          </span>{" "}
        </Fragment>
      ));
  });
}

export function SectionHeading({ title, children }) {
  return (
    <div className="mb-14 max-w-3xl">
      <h2
        data-split
        className="font-display text-4xl font-medium leading-[1.04] tracking-[-0.035em] text-[color:var(--acc)] sm:text-6xl"
      >
        <Words parts={[title]} />
      </h2>
      {children && (
        <p
          data-reveal
          className="mt-6 text-lg max-w-xl text-[color:var(--surf)]/70"
        >
          {children}
        </p>
      )}
    </div>
  );
}
