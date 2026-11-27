import { resources } from "../data/community";
import { Reveal } from "../components/Reveal";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function CommunityPage() {
  useDocumentTitle("Community & Resources — Digital Repository");

  return (
    <div className="community">
      <section className="page-hero">
        <h1 className="page-hero__title">Community &amp; Resources</h1>
        <p className="page-hero__lede">
          Community-led organisations and initiatives play an important role in
          helping queer parents navigate parenthood. These spaces facilitate the
          sharing of experiences, knowledge and resources, while fostering a
          sense of community and belonging among queer parents. The following are
          some groups and resources available to queer parents and those aspiring
          to start a family of their own.
        </p>
      </section>

      <div className="community__list">
        {resources.map((resource, index) => (
          <Reveal key={resource.id}>
            <article
              className="resource"
              style={{ transitionDelay: `${Math.min(index, 4) * 50}ms` }}
            >
              <div className="resource__copy">
                <div className="resource__heading">
                  <h2 className="resource__name">{resource.name}</h2>
                  <div className="resource__tags">
                    {resource.tags.map((tag) => (
                      <span
                        key={tag.label}
                        className={`tag tag--sm${
                          tag.accent === "blue" ? " tag--blue" : ""
                        }`}
                      >
                        {tag.label}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="resource__body">{resource.body}</p>
              </div>
              <img
                className="resource__image"
                src={resource.image}
                alt={resource.imageAlt}
              />
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
