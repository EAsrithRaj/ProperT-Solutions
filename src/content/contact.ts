// Only published business contact details and public form links belong here.
// NEXT_PUBLIC values are part of the static output and must never contain secrets.
export type Intent = "buy" | "sell" | "service" | "general";

export const labels: Record<Intent, string> = {
  buy: "Buy or invest",
  sell: "Sell property",
  service: "Property services",
  general: "General enquiry",
};

function publicForm(value?: string) {
  if (!value?.trim()) return null;
  const url = new URL(value.trim());
  if (url.protocol !== "https:" || url.username || url.password) {
    throw new Error("Enquiry forms require public HTTPS links without credentials.");
  }
  return url.href;
}

export const contact = {
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || null,
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null,
  forms: {
    buy: publicForm(process.env.NEXT_PUBLIC_FORM_BUY),
    sell: publicForm(process.env.NEXT_PUBLIC_FORM_SELL),
    service: publicForm(process.env.NEXT_PUBLIC_FORM_SERVICE),
    general: publicForm(process.env.NEXT_PUBLIC_FORM_GENERAL),
  } satisfies Record<Intent, string | null>,
};
