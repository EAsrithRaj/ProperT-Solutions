import { SiteLink } from "@/components/SiteLink";
import { Policy } from "@/components/Policy";
import { pageMeta } from "@/content/metadata";

export const metadata = pageMeta(
  "Terms & Conditions",
  "/terms-and-conditions/",
  "Terms for using the ProperTsolutions website, guides and enquiry tools.",
);

export default function TermsPage() {
  return (
    <Policy
      title="Terms & Conditions"
      introduction="These terms describe how you may use the ProperTsolutions website, its educational material and the enquiry tools."
      sections={[
        [
          "Using the website",
          "Use the site for lawful, genuine property research and enquiries. Respect the privacy of others and the availability of the website. Do not impersonate another person, submit material without authority or interfere with the site.",
        ],
        [
          "Property information",
          <>
            The property pages describe categories and common considerations. Images and architectural scenes
            are illustrative. Reviewing a page or starting an enquiry does not reserve a property, constitute
            an offer or establish a sale or agency agreement. See our{" "}
            <SiteLink href="/disclaimer/">disclaimer</SiteLink>.
          </>,
        ],
        [
          "Owner enquiries",
          "Provide accurate information to the best of your knowledge. Prepare an owner enquiry only for a property you own or are authorised to represent. Any public description, marketing authority or listing arrangement would require a separate discussion and review.",
        ],
        [
          "Services and appointments",
          "A request for information creates no appointment, fee agreement or commitment to provide a service. The people involved should confirm the scope, responsibilities, fees and terms before work starts. Independent providers are responsible for their own advice and work.",
        ],
        [
          "Website content",
          "You may read, share links to and print guides for your personal use. Respect the rights of the creators and owners of the text, logo, illustrations and 3D artwork. Obtain any necessary permission before republishing material or using it commercially.",
        ],
        [
          "Changes and external links",
          <>
            Pages and services may change. External sites have their own terms and availability. Check the
            destination before sharing personal information and read our{" "}
            <SiteLink href="/privacy-policy/">privacy policy</SiteLink> for how the enquiry tools operate.
          </>,
        ],
      ]}
    />
  );
}
