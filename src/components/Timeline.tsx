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
      }${index < 3 ? " timeline__item--short-line" : ""}${
        entry.id === "2022-adoption"
          ? " timeline__item--nudge-down"
          : entry.id === "2023-health"
            ? " timeline__item--nudge-down-parenthood"
            : ""
      }${entry.id === "2022-156" ? " timeline__item--nudge-up" : ""}`}
      style={{ transitionDelay: `${Math.min(index, 5) * 60}ms` }}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
    >
      {/* Hover summary sits LEFT of the timeline axis (Figma WText) */}
      <div
        className="timeline__summary-rail"
        aria-hidden={!active}
      >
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
              className={`summary-headline summary-headline--${entry.summary.accent}${
                entry.summary.centerLastLine
                  ? " summary-headline--center-last"
                  : ""
              }`}
            >
              {entry.summary.headline.split("\n").map((line, i, arr) => {
                const isLast = i === arr.length - 1;
                const centerLast =
                  Boolean(entry.summary.centerLastLine) && isLast;
                return (
                  <span
                    key={i}
                    className={
                      centerLast
                        ? "summary-headline__line summary-headline__line--center"
                        : "summary-headline__line"
                    }
                  >
                    {line}
                    {!isLast ? <br /> : null}
                  </span>
                );
              })}
            </p>
          {entry.summary.note ? (
            <p className="summary-note">{entry.summary.note}</p>
          ) : null}
        </div>
      </div>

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
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
      >
        <h3
          className={`timeline__title${
            active && entry.summary.accent === "pink"
              ? " timeline__title--hot"
              : ""
          }`}
        >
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
    </article>
  );
}

export function Timeline() {
  return (
    <section className="timeline" aria-label="Policy timeline">
      <p className="timeline-hint">
        <span className="timeline-hint__text">
          Scroll over the text to see it summarised
        </span>
      </p>
      {timeline.map((entry, index) => (
        <TimelineItem key={entry.id} entry={entry} index={index} />
      ))}
    </section>
  );
}
