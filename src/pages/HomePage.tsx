import { Link } from "react-router-dom";
import { Hero } from "../components/Hero";
import { Intro } from "../components/Intro";
import { Timeline } from "../components/Timeline";
import { SchemesTable } from "../components/SchemesTable";
import { Reveal } from "../components/Reveal";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function HomePage() {
  useDocumentTitle(
    "Digital Repository — The Reality of Starting a Family of One's Own",
  );

  return (
    <>
      <Hero />
      <Reveal>
        <Intro />
      </Reveal>
      <Timeline />
      <Reveal>
        <section className="cta-band" aria-label="Call to action">
          <p className="cta-band__quote">
            These restrictions create systemic barriers for queer citizens
            seeking to raise a family in the very nation they call home.
          </p>
          <Link className="cta-band__link" to="/lived-experiences">
            See how this manifests in the{" "}
            <span>journey of family formation</span>
            <svg
              width="22"
              height="16"
              viewBox="0 0 22 16"
              fill="none"
              aria-hidden="true"
            >
              <path d="M0 8h18" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M13 2l7 6-7 6"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
              />
            </svg>
          </Link>
        </section>
      </Reveal>
      <Reveal>
        <SchemesTable />
      </Reveal>
    </>
  );
}
