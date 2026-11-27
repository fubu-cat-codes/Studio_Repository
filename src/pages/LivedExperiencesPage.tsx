import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "../components/Reveal";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

/** Flash echo phrases over Cameron body copy at random ≥15s & <35s intervals. */
function LivedEchoOverlay() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let showTimer = 0;
    let hideTimer = 0;

    const schedule = () => {
      /* ≥15s and <35s */
      const delay = 15_000 + Math.random() * 20_000;
      showTimer = window.setTimeout(() => {
        setVisible(true);
        hideTimer = window.setTimeout(() => {
          setVisible(false);
          schedule();
        }, 3_000);
      }, delay);
    };

    schedule();
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div
      className={`lived-echo${visible ? " is-visible" : ""}`}
      aria-hidden="true"
    >
      <p>“Where’s the mother?”</p>
      <p>“Your wives are off today?”</p>
    </div>
  );
}

export function LivedExperiencesPage() {
  useDocumentTitle("Lived Experiences — Digital Repository");

  return (
    <div className="lived">
      <section className="lived-hero lived-hero--cally" aria-label="Cally and Ching">
        <div className="lived-hero__inner">
          <img
            className="lived-hero__photo"
            src="/assets/pages/lived-cally-ching.jpg"
            alt="Cally and Ching with their baby"
            width={1200}
            height={798}
          />
          <div className="lived-hero__copy">
            <h1 className="lived-hero__names">Cally &amp; Ching</h1>
            <p className="lived-hero__role">An Intended 2-Mother Family</p>
            <blockquote className="lived-hero__quote">
              “We choose to raise our family here because we are
              <br />
              Singaporeans. I have fierce love for our community. But as
              <br />
              I grow older, I feel that the country has less love for me.
              <br />
              The more you love, the more it hurts.”
            </blockquote>
            <p className="lived-hero__attr">- Ching Sia</p>
          </div>
        </div>
      </section>

      <Reveal>
        <section
          className="lived-body lived-body--cally"
          aria-label="Cally and Ching story"
        >
          <div className="lived-body__grid">
            <div className="lived-body__col">
              <span className="lived-watermark" aria-hidden="true">
                12
              </span>
              <p>
                Partners since 2019, this pair of mothers are passionate
                advocates for Singapore’s LGBTQ+ community. Ching has been part
                of the organising committee and the social media manager of Pink
                Dot for over 10 years. Cally is the co-founder of Prout, a social
                and support platform for the women of the local queer community.
                The couple registered their marriage in Melbourne in September
                2022 in an intimate signing ceremony. In Australia, they are
                legally married. In Singapore, however, the laws do not afford
                them the same legal recognition.
              </p>
              <h2 className="lived-stage">
                Stage 1: Discussions &amp; Considerations
              </h2>
              <p>
                Cally and Ching will also have to contend with national policies
                that prioritise a ‘traditional’ family nucleus over others. Since
                Cally is considered a single unwed mother in Singapore, her child
                will be seen as illegitimate. To legitimise the child, Cally will
                have to adopt her own biological child after she delivers.
                Unfortunately, this would mean the “other biological parent may
                no longer exercise custody over that child”.
              </p>
              <p className="lived-footnote">
                <sup>1</sup> data sourced from Ipsos Pride Report 2025
              </p>
            </div>
            <div className="lived-body__col">
              <span className="lived-watermark lived-watermark--right" aria-hidden="true">
                04
              </span>
              <h2 className="lived-stage">
                Stage 2: Fertility Treatment &amp; Pregnancy
              </h2>
              <p>
                The couple were unable to undergo IVF in Singapore, as fertility
                treatment is not available to “single unmarried women”. Instead,
                they travelled to Melbourne, Australia, to begin the process. The
                treatment came at a significant financial cost. Each round of egg
                retrieval cost at least S$10,000, with the IVF procedure itself
                costing another S$10,000. After six months of waiting, they found
                a suitable sperm donor: a 26-year-old Australian whom they
                considered relatively healthy. As Cally explained, the donor's
                health was an important consideration, particularly when
                accounting for potential underlying genetic conditions. For other
                couples in similar circumstances, the waiting period can be
                considerably longer. Some of their friends reportedly waited
                between two to three years to find a donor they felt comfortable
                with. Additionally, age is a significant factor in fertility
                treatment. Women aged 24–34 generally have higher IVF success
                rates, estimated at 45–50%. By age 40, success rates can decline
                to 13.6%.
              </p>
              <blockquote className="lived-pullquote">
                “..for queer folks, having a baby is an extremely deliberate
                choice, we would have discussed it to death and weighed all the
                options before even going into the process..”
                <cite>- Cally Cheung</cite>
              </blockquote>
            </div>
          </div>
          <p className="lived-bridge">
            Scroll below to learn about the experiences of a two-dad family
            <span aria-hidden="true"> ↓</span>
          </p>
        </section>
      </Reveal>

      <section className="lived-hero lived-hero--cameron" aria-label="Cameron and Andre">
        <div className="lived-hero__inner">
          <img
            className="lived-hero__photo"
            src="/assets/pages/lived-cameron-andre.jpg"
            alt="Cameron and Andre with their child"
            width={960}
            height={736}
          />
          <div className="lived-hero__copy">
            <h2 className="lived-hero__names">Cameron &amp; Andre</h2>
            <p className="lived-hero__role">An Intended 2-Father Family</p>
            <blockquote className="lived-hero__quote">
              “Let's just get ready and put on our armor because
              <br />
              whatever that comes to us, we'll have to deal with it.”
            </blockquote>
            <p className="lived-hero__attr">- Andre</p>
          </div>
        </div>
      </section>

      <Reveal>
        <section
          className="lived-body lived-body--cameron"
          aria-label="Cameron and Andre story"
        >
          <div className="lived-body__grid">
            <div className="lived-body__col">
              <span className="lived-watermark" aria-hidden="true">
                156
              </span>
              <p>
                Cameron and Andre first met in Australia in 2014. Having children
                was a topic of discussion even on their first date, as both
                shared aspirations of becoming fathers. They eventually got
                engaged in Paris and married in Australia. The couple decided to
                relocate to Singapore, taking into consideration their business
                commitments, quality of life (as well as the quality of
                education) and the additional support they would have in raising
                their child.
              </p>
              <h2 className="lived-stage">
                Stage 1: Family Formation and Surrogacy
              </h2>
              <p>
                The couple conceived their son, Tyler, through altruistic
                surrogacy in Canada, which they chose for its LGBTQ+ friendly
                environment. The process took approximately three years,
                involving significant financial costs, extensive planning and
                periods of emotional uncertainty. While the journey was
                challenging, the couple described witnessing the birth of their
                son as an incredibly fulfilling experience.
              </p>
              <h2 className="lived-stage">
                Stage 2: Legal Recognition and Parental Rights
              </h2>
              <p>
                Despite being legally married in Australia, both Cameron and
                Andre are considered single individuals in Singapore.
              </p>
              <p className="lived-inline-quote">
                “Even though my name is on his birth certificate, in Singapore,
                he is the dependent of Cameron.” - Andre
              </p>
            </div>
            <div className="lived-body__col">
              <span className="lived-watermark lived-watermark--right" aria-hidden="true">
                31
              </span>
              <p>
                While the couple have made legal arrangements through powers of
                attorney, there remains uncertainty as to whether Andre's
                parental rights would be recognised in the event of a medical
                emergency. Nevertheless, their encounters with healthcare
                professionals have been largely positive.
              </p>
              <h2 className="lived-stage">
                Stage 3: Navigating Societal Attitudes
              </h2>
              <p>
                The couple frequently encounter silent stares and confused looks
                when in public. When in public, the couple usually correct any
                comments about their family and brush it off with humour, as
                they’ve learnt to find amusement in the harmless judgement cast
                upon them. There have been occasions, however, where intrusive
                questions regarding their family structure are taken too far.
                Once, a landlord had requested a copy of Tyler's birth
                certificate before deciding whether to rent the property to them.
                To avoid disclosing their family structure, the couple no longer
                bring Tyler along to property viewings, as he would naturally
                address them as ‘Daddy’ and ‘Papa’. The couple have since found a
                community of gay fathers in Singapore, through which they
                exchange advice on surrogacy, schooling and visa matters, while
                organising social gatherings for their families.
              </p>
            </div>
            <LivedEchoOverlay />
          </div>
          <p className="lived-bridge lived-bridge--cta">
            <Link to="/community-resources">
              See the community support and resources available for queer parents
              <span aria-hidden="true"> →</span>
            </Link>
          </p>
        </section>
      </Reveal>
    </div>
  );
}
