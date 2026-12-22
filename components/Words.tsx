import { Fragment, type CSSProperties } from "react";

// Splits a heading into masked words for the rise-in reveal. `start` offsets the stagger
// so two lines of one heading animate as a single sequence.
export function Words({ text, start = 0 }: { text: string; start?: number }) {
  const words = text.split(" ");
  return words.map((word, i) => (
    <Fragment key={i}>
      <span className="mask">
        <span className="word" style={{ "--i": start + i } as CSSProperties}>
          {word}
        </span>
      </span>
      {i < words.length - 1 ? " " : null}
    </Fragment>
  ));
}
