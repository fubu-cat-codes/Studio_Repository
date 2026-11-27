import { readings } from "../data/readings";
import { Reveal } from "../components/Reveal";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function ReadingsPage() {
  useDocumentTitle("My Readings — Digital Repository");

  return (
    <div className="readings">
      <section className="page-hero page-hero--tall">
        <h1 className="page-hero__title">My Readings</h1>
      </section>

      <Reveal>
        <div className="readings__grid">
          {readings.map((item) => (
            <article
              key={item.id}
              className={`reading-card${
                item.id === "sq21" ? " reading-card--sq21" : ""
              }`}
            >
              <img
                className="reading-card__cover"
                src={item.image}
                alt=""
              />
              <h2 className="reading-card__title">{item.title}</h2>
              <p className="reading-card__cite">{item.citation}</p>
            </article>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
