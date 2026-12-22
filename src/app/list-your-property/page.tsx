import { SiteLink } from "@/components/SiteLink";
import { pageMeta } from "@/content/metadata";
import { Picture } from "@/components/Editorial";
import { Enquiry } from "@/components/enquiries/Enquiry";
import { Office } from "@/components/enquiries/Office";
import { Arrow } from "@/components/Icons";
import "../enquiries.css";

export const metadata = pageMeta(
  "List Your Property",
  "/list-your-property/",
  "Planning to sell, rent or lease in Hyderabad? Prepare an owner enquiry and decide which property details to share privately.",
);

export default function OwnerPage() {
  return (
    <>
      <header className="owner-header">
        <div className="wrap">
          <div>
            <p className="label eyebrow">For property owners</p>
            <h1>
              List your <em>property.</em>
            </h1>
            <p className="lead">
              Considering a sale, rent or lease? Start with a short description of your property and when you’d like to move
              forward.
            </p>
            <a className="button" href="#owner-enquiry">
              Prepare owner enquiry <Arrow direction="down" />
            </a>
          </div>
          <figure>
            <Picture art="garden" priority />
            <figcaption className="caption">Illustrative example only</figcaption>
          </figure>
        </div>
      </header>
      <div id="owner-enquiry" className="wrap owner-page section-space">
        <section className="owner-information">
          <p className="label eyebrow">Before you begin</p>
          <h2>
            Keep it <em>private.</em>
          </h2>
          <p className="body-copy">
            A broad locality, property type and approximate area are enough for a first discussion. Keep
            ownership records and access instructions for an appropriate private channel.
          </p>
          <p className="body-copy">
            Preparing an enquiry does not publish a listing. Any later public description should be reviewed
            and agreed with you first.
          </p>
          <SiteLink href="/insights/owner-visit-notes/" className="text-action">
            Read the owner’s guide <Arrow direction="out" />
          </SiteLink>
        </section>
        <section className="contact-panel owner-panel" aria-label="Owner enquiry">
          <h2>
            Property <em>details.</em>
          </h2>
          <noscript>
            <p className="body-copy">
              Contact the office directly or enable JavaScript to prepare your draft.
            </p>
          </noscript>
          <Enquiry intent="sell" />
        </section>
        <Office />
      </div>
    </>
  );
}
