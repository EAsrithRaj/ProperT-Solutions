import { SiteLink } from "@/components/SiteLink";
import { categories } from "@/content/properties";
import { groups, services, serviceUrl } from "@/content/services";
import { articles } from "@/content/insights";
import { Arrow, Plus } from "../Icons";
import { Action, ArticleLink, EnquiryCTA, IndexLink, Picture, pad } from "../Editorial";
import { BuildingDrawing } from "../BuildingDrawing";
import { PropertyShowcase } from "./PropertyShowcase";

const ways = [
  ["Buy or invest", "/contact/?intent=buy"],
  ["Sell my property", "/list-your-property/"],
  ["Find a property service", "/contact/?intent=service"],
  ["Ask a general question", "/contact/"],
];
const approach = [
  ["Listen", "We start with how you want to use the space, your priorities and what you want to avoid."],
  ["Compare", "We look at options side by side and identify the questions that need a closer review."],
  [
    "Coordinate",
    "We agree on the next step and bring in the right professional when specialist input is needed.",
  ],
];

function PropertyServices() {
  return (
    <section className="service-feature">
      <div className="wrap section-space split-feature">
        <div className="service-feature-title">
          <p className="label eyebrow">Our services</p>
          <h2>
            From the first visit
            <br />
            <em>to the finishing touches.</em>
          </h2>
          <BuildingDrawing />
        </div>
        <div>
          {groups.map(({ name }, i) => (
            <details className="service-details" name="services" key={name} open={i === 0}>
              <summary>
                <span className="index-count">{pad(i + 1)}</span>
                <span>{name}</span>
                <Plus />
              </summary>
              <ul>
                {services
                  .filter((service) => service.group === i)
                  .map((service) => (
                    <li key={service.slug}>
                      <SiteLink href={serviceUrl(service.slug)}>
                        {service.name}
                        <Arrow direction="out" width="17" />
                      </SiteLink>
                    </li>
                  ))}
              </ul>
            </details>
          ))}
          <Action href="/services/">Explore all services</Action>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="experience">
      <div className="wrap section-space">
        <div className="experience-text">
          <div>
            <p className="label eyebrow">Our experience</p>
            <h2>
              Rooted in <em>Hyderabad.</em>
            </h2>
          </div>
          <div>
            <p className="body-copy">
              Our senior real estate professionals bring more than two decades of industry experience to
              decisions about homes, land and commercial spaces across Hyderabad and its surroundings.
            </p>
            <Action href="/about/">About ProperTsolutions</Action>
          </div>
        </div>
        <figure className="city-view">
          <Picture art="boulevard" sizes="90vw" />
          <figcaption>Architectural illustration</figcaption>
        </figure>
        <div className="philosophy">
          <h3 className="label eyebrow">Our philosophy</h3>
          <p>
            A property is part of a much bigger plan. <em>We start with yours.</em>
          </p>
        </div>
      </div>
    </section>
  );
}

function Help() {
  return (
    <section className="help">
      <div className="wrap section-space">
        <div className="split-feature">
          <div>
            <p className="label eyebrow">Your next step</p>
            <h2>
              How can
              <br />
              we <em>help you?</em>
            </h2>
          </div>
          <div className="rule-list">
            {ways.map(([title, href]) => (
              <IndexLink href={href} title={title} key={title} />
            ))}
          </div>
        </div>
        <div className="approach">
          <h3 className="label eyebrow">Our approach</h3>
          <ol>
            {approach.map(([title, body], index) => (
              <li key={title}>
                <span className="index-count">{pad(index + 1)}</span>
                <h4>{title}</h4>
                <p className="body-copy">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function HomeContent() {
  return (
    <>
      <div id="businesses" className="wrap">
        <dl className="credentials">
          <div>
            <dt>Our focus</dt>
            <dd>
              Hyderabad <em>&amp; surrounds</em>
            </dd>
          </div>
          <div>
            <dt>Industry experience</dt>
            <dd>
              20+ <em>years</em>
            </dd>
          </div>
          <div>
            <dt>Our work</dt>
            <dd>
              {categories.length} <em>property categories</em>
            </dd>
          </div>
          <div>
            <dt>Our support</dt>
            <dd>
              {services.length} <em>real estate services</em>
            </dd>
          </div>
        </dl>
      </div>
      <section className="wrap section-space properties-feature">
        <div className="section-heading">
          <div>
            <p className="label eyebrow">Properties</p>
            <h2>
              Explore by <em>property type.</em>
            </h2>
          </div>
          <Action href="/properties/">View all categories</Action>
        </div>
        <PropertyShowcase />
      </section>
      <PropertyServices />
      <Experience />
      <Help />
      <section className="wrap section-space home-journal">
        <div className="section-heading">
          <div>
            <p className="label eyebrow">Insights</p>
            <h2>
              Notes from <em>the field.</em>
            </h2>
          </div>
          <Action href="/insights/">All insights</Action>
        </div>
        <div className="journal-grid">
          <ArticleLink large article={articles[1]} />
          <div className="journal-row">
            <ArticleLink article={articles[0]} />
            <ArticleLink article={articles[2]} />
            <ArticleLink article={articles[3]} />
          </div>
        </div>
      </section>
      <EnquiryCTA />
    </>
  );
}
