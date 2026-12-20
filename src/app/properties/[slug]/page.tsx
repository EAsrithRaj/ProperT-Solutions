import { notFound } from "next/navigation";
import { categories, propertyUrl } from "@/content/properties";
import { services, serviceUrl } from "@/content/services";
import { pageMeta, type SlugPage } from "@/content/metadata";
import { Action, Back, EnquiryCTA, IndexLink, Picture, Reading, pad } from "@/components/Editorial";
import "../properties.css";

export const dynamicParams = false;
export const generateStaticParams = () => categories.map(({ slug }) => ({ slug }));

async function resolveCategory({ params }: SlugPage) {
  const { slug } = await params;
  return categories.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: SlugPage) {
  const category = await resolveCategory(props);
  return pageMeta(`${category.name} · Property Guide`, propertyUrl(category.slug), category.summary);
}

export default async function CategoryPage(props: SlugPage) {
  const category = await resolveCategory(props);
  const index = categories.indexOf(category);
  const next = categories[(index + 1) % categories.length];
  const contact = `/contact/?intent=buy&category=${category.slug}`;
  return (
    <>
      <header className="category-opening">
        <div className="wrap">
          <div>
            <Back href="/properties/" name="All property guides" />
            <h1>{category.name}</h1>
            <p className="category-sub">{category.examples}</p>
            <p className="lead">{category.summary}</p>
            <Action href={contact} solid>
              Enquire about {category.name.toLowerCase()}
              {index < 2 && " properties"}
            </Action>
          </div>
          <figure>
            <Picture art={category.image} priority />
            <figcaption className="caption">
              <span>
                Guide {pad(index + 1)} / {pad(categories.length)}
              </span>
              <span>Illustrative example only</span>
            </figcaption>
          </figure>
        </div>
      </header>
      <section className="wrap section-space property-walk">
        <div>
          <p className="label eyebrow">The site visit</p>
          <h2>
            What to <em>look for.</em>
          </h2>
        </div>
        <ol className="numbered-notes">
          {category.checks.map(([title, body], i) => (
            <li key={title}>
              <span className="index-count">{pad(i + 1)}</span>
              <div>
                <h3>{title}</h3>
                <p className="body-copy">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <aside className="wrap" aria-label="A field note">
        <div className="field-note">
          <Picture art={category.detail} />
          <div>
            <p className="label eyebrow">A field note</p>
            <p>{category.note}</p>
          </div>
        </div>
      </aside>
      <div className="wrap section-space category-resources">
        <section>
          <h2 className="label eyebrow">Relevant services</h2>
          <div>
            {category.services.map((slug) => (
              <IndexLink
                key={slug}
                href={serviceUrl(slug)}
                title={services.find((item) => item.slug === slug)!.name}
              />
            ))}
          </div>
        </section>
        <div>
          <Reading slug={category.article} />
          <div className="next-guide">
            <Action href={propertyUrl(next.slug)}>Next guide · {next.name}</Action>
          </div>
        </div>
      </div>
      <EnquiryCTA href={contact} action="Share your requirements">
        Planning <em>a visit?</em>
      </EnquiryCTA>
    </>
  );
}
