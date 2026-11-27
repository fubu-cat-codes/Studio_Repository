export function Hero() {
  return (
    <section className="hero" id="home" aria-label="Introduction">
      <img
        className="hero__media"
        src="/assets/hero-cover.jpg"
        alt=""
        width={2000}
        height={1118}
      />
      <div className="hero__tint" aria-hidden="true" />
      <div className="hero__content">
        <h1 className="hero__title">
          <img
            className="hero__logo"
            src="/assets/logo-title.png"
            alt="The Reality of Starting a Family of One's Own"
            width={2088}
            height={887}
          />
        </h1>
        <p className="hero__lede">
          For many locals, starting a family is both an expected and celebrated
          milestone—
          <br />
          but what does that same journey look like for queer couples in
          Singapore?
        </p>
      </div>
    </section>
  );
}
