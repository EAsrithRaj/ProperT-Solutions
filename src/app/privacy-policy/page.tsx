import { Policy } from "@/components/Policy";
import { pageMeta } from "@/content/metadata";

export const metadata = pageMeta(
  "Privacy Policy",
  "/privacy-policy/",
  "How this site handles local drafts, session preferences and links to external forms.",
);

export default function PrivacyPage() {
  return (
    <Policy
      title="Privacy Policy"
      introduction="You can explore this website without an account. The enquiry tool lets you prepare a draft on your device. Reviewing a draft does not send it to ProperTsolutions."
      sections={[
        [
          "Information in your draft",
          "Depending on the enquiry, you may enter a property type or service, general location, approximate area, timing and notes. Your full name and phone number are required to prepare a draft. An email address and all other details are optional. The website uses what you type to prepare your summary in the current page. It has no submission database and does not save drafts to browser storage.",
        ],
        [
          "Your copies",
          "You control whether to copy or download your summary. Clear the draft from the review screen when finished. Browser autofill, history restoration, downloaded files and clipboard contents are managed by your device. Take care on a shared device.",
        ],
        [
          "The opening animation",
          "The homepage uses a browser session flag named propert.intro to remember whether the brand introduction has played. The flag contains no enquiry details. You can clear it through your browser’s site data settings.",
        ],
        [
          "Site delivery",
          "Fonts, illustrations and the 3D model are served with the site. We have not included advertising pixels or analytics trackers. A hosting provider may process technical request information, including IP address, requested page and browser details, to deliver and protect the site.",
        ],
        [
          "External services and direct contact",
          "Directions open Google Maps using our public office address. Where an external enquiry form is available, it opens separately. Check that provider’s privacy notice before entering information. If you contact us directly, the details you share may be used to understand the request, respond and coordinate the help you ask for.",
        ],
        [
          "Your choices",
          "Only share information you are authorised to share. Leave identity records, financial details and private ownership documents out of enquiry notes. For questions or requests to access, correct or delete information you have shared directly, contact the office below. We cannot retrieve an unsent draft from your device.",
        ],
      ]}
    />
  );
}
