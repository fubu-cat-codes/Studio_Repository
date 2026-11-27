export function Intro() {
  return (
    <section className="intro" aria-label="Context">
      <div className="intro__grid">
        <div className="intro__col intro__col--left">
          <p>
            Following the repeal of Section 377A in 2023, public attitudes
            towards the LGBTQ+ community have continued to shift, with slightly{" "}
            <span className="mark">
              more than 50% of survey respondents expressing support
            </span>{" "}
            for same-sex marriage and adoption
            <sup>1</sup>.
          </p>
          <p>
            Despite this growing acceptance, the state continues to withhold
            legal recognition from queer families, leaving them without access
            to parental, inheritance and other family-related rights afforded to
            legally recognised family units.
          </p>
          <p className="intro__footnote">
            <sup>1</sup> data sourced from Ipsos Pride Report 2025
          </p>
        </div>
        <div className="intro__col intro__col--right">
          <p>
            Over the past century, numerous policies have been adapted,
            repealed, and introduced. While some legislative developments have
            marked progress for the LGBTQ+ community, majority continue to
            uphold traditional notions of family,{" "}
            <span className="mark">
              intentionally excluding alternative family structures from state
              recognition.
            </span>
          </p>
          <p className="intro__hint">
            The timeline below highlights key policies that have shaped the
            landscape for queer families in Singapore
            <span className="intro__arrow" aria-hidden="true">
              ↓
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
