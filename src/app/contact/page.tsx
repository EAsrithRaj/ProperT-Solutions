import { Suspense } from "react";
import { ContactComposer } from "@/components/enquiries/ContactComposer";
import { Office } from "@/components/enquiries/Office";
import { pageMeta } from "@/content/metadata";
import "../enquiries.css";

export const metadata = pageMeta(
  "Contact Us",
  "/contact/",
  "Find the ProperTsolutions office in Nagole, Hyderabad, or prepare an enquiry for buying, investing, selling, renting, leasing or property services.",
);

export default function ContactPage() {
  return (
    <div className="wrap contact-page section-space">
      <header>
        <p className="label eyebrow">Contact Us</p>
        <h1>
          Let’s <em>talk.</em>
        </h1>
        <p className="lead">Tell us about the place, the project or the question on your mind.</p>
      </header>
      <section className="contact-panel" aria-label="Your enquiry">
        <Suspense
          fallback={
            <p className="body-copy">
              Use the office details on this page, or enable JavaScript to prepare a draft.
            </p>
          }
        >
          <ContactComposer />
        </Suspense>
      </section>
      <Office />
    </div>
  );
}
