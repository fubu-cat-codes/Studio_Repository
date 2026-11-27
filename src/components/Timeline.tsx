import { useState, type ReactNode } from "react";
import { timeline, type TimelineEntry } from "../data/timeline";

function underlineText(
  text: string,
  underlines: TimelineEntry["underlines"],
): ReactNode[] {
  const applicable = underlines.filter((u) => text.includes(u.text));
  if (!applicable.length) return [text];

  const nodes: ReactNode[] = [];
  let remaining = text;
  let key = 0;

  for (const u of applicable) {
    const idx = remaining.indexOf(u.text);
    if (idx === -1) continue;
    if (idx > 0) nodes.push(remaining.slice(0, idx));
    nodes.push(
      <span key={`u-${key++}`} className={`uline uline--${u.accent}`}>
        {u.text}
      </span>,
    );
    remaining = remaining.slice(idx + u.text.length);
  }
  if (remaining) nodes.push(remaining);
  return nodes;
}

function TimelineItem({ entry }: { entry: TimelineEntry }) {
  const [active, setActive] = useState(false);

  return (
    <article className={`timeline__item${active ? " is-active" : ""}`}>
      <div className="timeline__meta">
        {entry.year ? <p className="timeline__year">{entry.year}</p> : null}
        <div className={entry.tags.length > 1 ? "tag-stack" : undefined}>
          {entry.tags.map((tag) => (
            <span
              key={`${entry.id}-${tag.label}`}
              className={`tag${tag.accent === "blue" ? " tag--blue" : ""}`}
            >
              {tag.label}
            </span>
          ))}
        </div>
      </div>

      <div
        className="timeline__body"
        tabIndex={0}
        role="button"
        aria-expanded={active}
        aria-label={`${entry.title}. Hover or focus to see summary.`}
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
      >
        <div className="timeline__panel timeline__default" hidden={active}>
          <h3 className="timeline__title">{entry.title}</h3>
          {entry.paragraphs.map((p, i) => (
            <p className="timeline__copy" key={i}>
              {underlineText(p, entry.underlines)}
            </p>
          ))}
        </div>

        <div className="timeline__panel timeline__summary" hidden={!active}>
          <p
            className={`timeline__title${
              entry.summary.accent === "pink" ? " timeline__title--hot" : ""
            }`}
          >
            {entry.title}
          </p>
          <p
            className={`summary-headline summary-headline--${entry.summary.accent}`}
          >
            {entry.summary.headline}
          </p>
          {entry.summary.note ? (
            <p className="summary-note">{entry.summary.note}</p>
          ) : null}
          {entry.summary.images?.length ? (
            <div className="summary-scraps">
              {entry.summary.images.map((src) => (
                <img key={src} src={src} alt="" />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function Timeline() {
  return (
    <>
      <p className="timeline-hint">Scroll over the text to see it summarised</p>
      <section className="timeline" aria-label="Policy timeline">
        {timeline.map((entry) => (
          <TimelineItem key={entry.id} entry={entry} />
        ))}
      </section>
    </>
  );
}
