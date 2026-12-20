import { notFound } from "next/navigation";
import { Action, Back, Picture, EnquiryCTA, Reading, pad } from "@/components/Editorial";
import { pageMeta, type SlugPage } from "@/content/metadata";
import { groups, services, serviceUrl } from "@/content/services";
import "../services.css";

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

async function resolveService({ params }: SlugPage) {
  const { slug } = await params;
  return services.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: SlugPage) {
  const service = await resolveService(props);
  return pageMeta(service.name, serviceUrl(service.slug), service.summary);
}

export default async function ServicePage(props: SlugPage) {
  const service = await resolveService(props);
  const link = `/contact/?intent=service&service=${service.slug}`;
  return (
    <>
      <header className="wrap service-heading">
        <div className="service-route">
          <Back href="/services/" name="All services" />
          <span>{groups[service.group].name}</span>
        </div>
        <div className="service-lead">
          <div>
            <h1>{service.name}</h1>
            <p className="lead">{service.summary}</p>
            <Action solid href={link}>
              Enquire about this service
            </Action>
          </div>
          <figure>
            <Picture art={service.image} priority />
            <figcaption className="caption">Illustrative image</figcaption>
          </figure>
        </div>
        <div className="service-role">
          <p className="label eyebrow">{service.delivery}</p>
          <p className="body-copy">{service.scope}</p>
        </div>
      </header>
      <section className="service-steps">
        <div className="wrap section-space">
          <p className="label eyebrow">The process</p>
          <h2>
            What to <em>expect.</em>
          </h2>
          <ol className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-x-[5%]">
            {service.steps.map(([title, text], i) => (
              <li key={title}>
                <span className="index-count">{pad(i + 1)}</span>
                <h3>{title}</h3>
                <p className="body-copy">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <div className="wrap split-feature section-space prepare">
        <section>
          <h2 className="label eyebrow">For our first conversation</h2>
          <ul>
            {service.bring.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <Reading slug={service.article} />
      </div>
      <EnquiryCTA href={link} action="Start a service enquiry">
        Discuss <em>your plans.</em>
      </EnquiryCTA>
    </>
  );
}
