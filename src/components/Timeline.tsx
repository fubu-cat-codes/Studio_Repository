import { useState, type ReactNode } from "react";
import { timeline, type TimelineEntry } from "../data/timeline";
import { useInView } from "../hooks/useInView";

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

function TimelineItem({
  entry,
  index,
}: {
  entry: TimelineEntry;
  index: number;
}) {
  const [active, setActive] = useState(false);
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <article
      ref={ref}
      className={`timeline__item${active ? " is-active" : ""}${
        inView ? " is-inview" : ""
      }`}
      style={{ transitionDelay: `${Math.min(index, 5) * 60}ms` }}
    >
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
        style={{ maxWidth: entry.bodyWidth }}
        tabIndex={0}
        role="button"
        aria-expanded={active}
        aria-label={`${entry.title}. Hover or focus to see summary.`}
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
      >
        <div
          className="timeline__panel timeline__default"
          aria-hidden={active}
        >
          <h3 className="timeline__title">
            {entry.title.split("\n").map((line, i, arr) => (
              <span key={i}>
                {line}
                {i < arr.length - 1 ? <br /> : null}
              </span>
            ))}
          </h3>
          {entry.paragraphs.map((p, i) => (
            <p className="timeline__copy" key={i}>
              {underlineText(p, entry.underlines)}
            </p>
          ))}
        </div>

        <div
          className="timeline__panel timeline__summary"
          aria-hidden={!active}
        >
          <p
            className={`timeline__title${
              entry.summary.accent === "pink" ? " timeline__title--hot" : ""
            }`}
          >
            {entry.title.split("\n").map((line, i, arr) => (
              <span key={i}>
                {line}
                {i < arr.length - 1 ? <br /> : null}
              </span>
            ))}
          </p>
          <div
            className="summary-stage"
            style={{ width: entry.summary.headlineWidth }}
          >
            {entry.summary.images?.length ? (
              <div className="summary-scraps" aria-hidden="true">
                {entry.summary.images.map((img) => (
                  <img
                    key={img.src}
                    src={img.src}
                    alt=""
                    width={img.width}
                    height={img.height}
                    className={`summary-scrap summary-scrap--${img.treatment}`}
                    style={{
                      width: img.width,
                      height: img.height,
                      left: img.left ?? 0,
                      top: img.top ?? 0,
                    }}
                  />
                ))}
              </div>
            ) : null}
            <p
              className={`summary-headline summary-headline--${entry.summary.accent}`}
            >
              {entry.summary.headline}
            </p>
            {entry.summary.note ? (
              <p className="summary-note">{entry.summary.note}</p>
            ) : null}
          </div>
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
        {timeline.map((entry, index) => (
          <TimelineItem key={entry.id} entry={entry} index={index} />
        ))}
      </section>
    </>
  );
}
