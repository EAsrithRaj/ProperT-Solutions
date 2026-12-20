import { SiteLink } from "@/components/SiteLink";
import { Arrow } from "@/components/Icons";
import { PageStart, EnquiryCTA, Picture, imageNotice, pad } from "@/components/Editorial";
import { categories, propertyUrl } from "@/content/properties";
import { pageMeta } from "@/content/metadata";
import "./properties.css";

export const metadata = pageMeta(
  "Properties",
  "/properties/",
  "Compare five property types across Hyderabad and surrounding areas, with questions to take on a site visit.",
);

export default function PropertiesPage() {
  return (
    <>
      <PageStart
        section="Hyderabad & surrounding areas"
        title={
          <>
            Property <em>guides.</em>
          </>
        }
        intro="From a city apartment to a quiet stretch of farmland, explore what to look for and what to ask before a visit."
      >
        <p className="property-notice">{imageNotice}</p>
      </PageStart>
      <div className="wrap category-collection">
        {categories.map(({ slug, name, examples, summary, image }, index) => (
          <SiteLink key={slug} href={propertyUrl(slug)} className="collection-link">
            <Picture art={image} priority={index === 0} decorative />
            <div className="collection-copy">
              <span className="label">Guide {pad(index + 1)}</span>
              <h2>
                {name} <Arrow direction="out" width="30" height="30" />
              </h2>
              <p>{examples}</p>
              {(index === 0 || index === 4) && <p className="body-copy">{summary}</p>}
            </div>
          </SiteLink>
        ))}
      </div>
      <EnquiryCTA href="/contact/?intent=buy" action="Buying or Investing">
        Tell us what <em>you’re looking for.</em>
      </EnquiryCTA>
    </>
  );
}
