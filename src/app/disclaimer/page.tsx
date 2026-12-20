import { Policy } from "@/components/Policy";
import { pageMeta } from "@/content/metadata";

export const metadata = pageMeta(
  "Disclaimer",
  "/disclaimer/",
  "How to interpret illustrative property images, educational content and professional service information.",
);

export default function DisclaimerPage() {
  return (
    <Policy
      title="Disclaimer"
      introduction="Our guides and service descriptions provide general information for people exploring real estate in and around Hyderabad."
      sections={[
        [
          "Illustrations and availability",
          "The architectural images, example properties and Hyderabad diorama are illustrative. They do not identify available inventory, completed client projects, exact site conditions or a surveyed representation of the city. No price, ownership, possession date or approval can be inferred from an image.",
        ],
        [
          "Independent verification",
          <>
            Verify the specific property, seller’s authority, boundaries, access, permitted use, documents,
            financial terms and applicable approvals with qualified professionals and the relevant
            authorities. For projects and agents, consult the{" "}
            <a
              href="https://rera.telangana.gov.in/SearchRegistryInfo"
              target="_blank"
              rel="noopener noreferrer"
            >
              Telangana RERA public registry
            </a>{" "}
            where applicable.
          </>,
        ],
        [
          "Professional advice",
          "General editorial content and coordination cannot replace a review of your circumstances. Ask a qualified professional for legal, financial, tax, engineering or other specialist advice. A lender makes its own lending decisions.",
        ],
        [
          "Outcomes",
          "Availability, prices and market conditions can change. ProperTsolutions does not guarantee appreciation, investment performance, rental income, approvals, loan eligibility, savings or the conclusion of a transaction.",
        ],
        [
          "Other providers",
          "An introduction allows you to discuss a service directly with a provider. Check the provider’s qualifications, scope, fees, exclusions and terms independently before proceeding.",
        ],
      ]}
    />
  );
}
