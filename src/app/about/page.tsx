import Image from "next/image";
import { SignatureT } from "@/components/Brand";
import { Action, EnquiryCTA, Picture, pad } from "@/components/Editorial";
import { pageMeta } from "@/content/metadata";
import "./about.css";

export const metadata = pageMeta(
  "About Us",
  "/about/",
  "Meet ProperTsolutions, a Hyderabad real estate company bringing more than two decades of professional experience to property decisions in Telangana.",
);

const values = [
  ["Clarity", "Explain the choices, the costs still to confirm and the questions that need a specialist."],
  [
    "Discretion",
    "Keep private conversations and documents separate from material intended for public viewing.",
  ],
  ["Accountability", "Agree who is doing what and leave each conversation with a clear next step."],
  ["Respect", "Give people the space to visit again, reconsider and make a decision in their own time."],
];

export default function AboutPage() {
  return (
    <>
      <header className="about-header">
        <div className="wrap">
          <div className="about-title">
            <p className="label eyebrow">About ProperTsolutions</p>
            <h1>
              The{" "}
              <span className="about-t">
                <span className="sr-only">T</span>
                <SignatureT />
              </span>{" "}
              is for
              <br />
              <em>Telangana.</em>
            </h1>
            <p className="lead">
              We’re a Hyderabad real estate company helping people find, assess, sell and improve property in
              the city and its surrounding areas.
            </p>
          </div>
          <Image
            className="about-lake"
            src="/scene/telangana.webp"
            width={1120}
            height={1134}
            sizes="(max-width: 800px) 90vw, 48vw"
            fetchPriority="high"
            loading="eager"
            alt="The standing Buddha of Hussain Sagar with the orange sun from our Hyderabad diorama"
          />
        </div>
      </header>
      <section className="wrap section-space about-story">
        <h2 className="label eyebrow">Our name &amp; philosophy</h2>
        <div>
          <p className="statement">
            A home changes a commute. A shop changes a street. <em>Place matters.</em>
          </p>
          <div className="body-copy">
            <p>
              The orange T in ProperTsolutions stands for Telangana. It’s a reminder to start with the place
              itself. A familiar road can feel very different at school time, and two plots on the same street
              can call for different plans.
            </p>
            <p>
              Our philosophy is to understand what a property needs to make possible for the people using it.
              That shapes the places we look at together and the questions we ask along the way.
            </p>
          </div>
        </div>
      </section>
      <section className="about-practice">
        <div className="wrap section-space split-feature">
          <figure>
            <Picture art="plans" />
            <figcaption className="caption">Architectural illustration</figcaption>
          </figure>
          <div>
            <p className="label eyebrow">Experience &amp; expertise</p>
            <h2>
              More than <em>two decades</em> in real estate.
            </h2>
            <div className="body-copy">
              <p>
                Our senior professionals bring industry experience to property identification, comparisons and
                transaction coordination across residential, commercial and rural settings.
              </p>
              <p>
                When a question needs a legal opinion, financing or a technical assessment, we help bring the
                relevant professional into the conversation. You know who is responsible for the advice and
                who is coordinating the work.
              </p>
            </div>
            <Action href="/services/">Our services</Action>
          </div>
        </div>
      </section>
      <section className="wrap section-space about-purpose">
        <div>
          <h2 className="label eyebrow">Our vision</h2>
          <p>
            Property decisions people can look back on <em>with confidence.</em>
          </p>
        </div>
        <div>
          <h2 className="label eyebrow">Our mission</h2>
          <p>
            Make local knowledge and specialist support <em>easier to reach.</em>
          </p>
        </div>
      </section>
      <section className="wrap">
        <div className="about-values section-space">
          <div>
            <p className="label eyebrow">Our values</p>
            <h2>
              How we <em>work.</em>
            </h2>
          </div>
          <ul>
            {values.map(([value, description], i) => (
              <li key={value}>
                <span className="index-count">{pad(i + 1)}</span>
                <div>
                  <h3>{value}</h3>
                  <p className="body-copy">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <EnquiryCTA />
    </>
  );
}
