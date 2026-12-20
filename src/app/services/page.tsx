import { EnquiryCTA, IndexLink, pad } from "@/components/Editorial";
import { BuildingDrawing } from "@/components/BuildingDrawing";
import { Arrow } from "@/components/Icons";
import { groups, services, serviceUrl } from "@/content/services";
import { pageMeta } from "@/content/metadata";
import "./services.css";

export const metadata = pageMeta(
  "Services",
  "/services/",
  "Property advisory, due diligence, transaction coordination and specialist support for building and improving property in Hyderabad.",
);

export default function ServicesPage() {
  return (
    <>
      <header className="directory-intro">
        <div className="wrap split-feature">
          <div>
            <p className="label eyebrow">Our expertise</p>
            <h1>
              Property <em>services.</em>
            </h1>
            <p className="lead">
              Bring us a single question or a brief for a whole project. We’ll help identify the next step and
              who needs to be involved.
            </p>
          </div>
          <BuildingDrawing />
        </div>
      </header>
      <div className="wrap">
        <nav className="service-jumps" aria-label="Service groups">
          {groups.map(({ name }, i) => (
            <a key={name} href={`#group-${i + 1}`}>
              <span className="index-count">{pad(i + 1)}</span>
              {name}
              <Arrow direction="down" width="16" />
            </a>
          ))}
        </nav>
        <div className="directory">
          {groups.map(({ name, description }, i) => (
            <section id={`group-${i + 1}`} key={name} className="service-group">
              <div>
                <p className="label eyebrow">Services / {pad(i + 1)}</p>
                <h2>{name}</h2>
                <p className="body-copy">{description}</p>
              </div>
              <div>
                {services
                  .filter((item) => item.group === i)
                  .map((service) => (
                    <IndexLink
                      key={service.slug}
                      title={service.name}
                      href={serviceUrl(service.slug)}
                      subtitle={service.delivery}
                    />
                  ))}
              </div>
            </section>
          ))}
        </div>
        <aside className="service-scope">
          <h2 className="label eyebrow">Who does the work?</h2>
          <p className="body-copy">
            ProperTsolutions handles property advisory and coordination directly. Where a matter calls for a
            lawyer, lender, architect, engineer or other specialist, we help make the connection. You agree
            the scope, fees and terms with the professional you choose.
          </p>
        </aside>
      </div>
      <EnquiryCTA href="/contact/?intent=service" action="Enquire about a service">
        Where should <em>we start?</em>
      </EnquiryCTA>
    </>
  );
}
