"use client";

import { SiteLink } from "@/components/SiteLink";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Arrow } from "@/components/Icons";
import { contact, labels, type Intent } from "@/content/contact";
import { categories } from "@/content/properties";
import { services } from "@/content/services";

interface Draft {
  category: string;
  service: string;
  locality: string;
  timeline: string;
  area: string;
  areaUnit: string;
  purpose: string;
  note: string;
  name: string;
  reply: string;
}

const notes: Record<Intent, string> = {
  buy: "What would make a property right for you?",
  sell: "What else should we know about the property?",
  service: "What would you like help with?",
  general: "Your question",
};

const initial: Draft = {
  category: "",
  service: "",
  locality: "",
  timeline: "",
  area: "",
  areaUnit: "sq ft",
  purpose: "",
  note: "",
  name: "",
  reply: "",
};

function compose(intent: Intent, draft: Draft) {
  const property =
    draft.category === "unsure"
      ? "Still exploring"
      : categories.find((item) => item.slug === draft.category)?.name;
  const service =
    draft.service === "unsure"
      ? "Help me choose"
      : services.find((item) => item.slug === draft.service)?.name;
  const details = [
    ["Property type", property],
    ["Service", service],
    ["Purpose", draft.purpose],
    ["Locality", draft.locality],
    ["Approximate area", draft.area && `${draft.area} ${draft.areaUnit}`],
    ["Timing", draft.timeline],
    ["Name", draft.name],
    ["Reply to", draft.reply],
  ];
  const lines = details
    .filter(([, value]) => value?.trim())
    .map(([label, value]) => `${label} — ${value?.trim()}`);
  return [`ProperTsolutions · ${labels[intent]}`, "", ...lines, "", draft.note.trim()].join("\n").trim();
}

function FormDestination({ intent }: { intent: Intent }) {
  const href = contact.forms[intent];
  return href ? (
    <div className="form-destination">
      <a className="text-action" href={href} rel="noopener noreferrer" target="_blank">
        Open enquiry form <Arrow direction="out" />
      </a>
      <p>
        The form opens separately. You can paste your draft there. No information is transferred
        automatically.
      </p>
    </div>
  ) : (
    <p className="pending-form">
      <span>Enquiry form link pending</span> · You can prepare a draft here. Online submission is unavailable.
    </p>
  );
}

function DraftReview({
  intent,
  text,
  edit,
  clear,
}: {
  intent: Intent;
  text: string;
  edit: () => void;
  clear: () => void;
}) {
  const [status, setStatus] = useState("");
  const preview = useRef<HTMLTextAreaElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    title.current?.focus();
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Draft copied to your clipboard.");
    } catch {
      preview.current?.focus();
      preview.current?.select();
      setStatus("Your draft is selected. Use your device’s Copy command.");
    }
  }

  function save() {
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const download = document.createElement("a");
    download.href = url;
    download.download = `propert-${intent}-enquiry.txt`;
    document.body.appendChild(download);
    download.click();
    download.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus("A text file was requested. Check your downloads.");
  }

  return (
    <section className="draft-review">
      <h3 ref={title} tabIndex={-1}>
        Review your draft
      </h3>
      <p>
        <strong>Nothing has been sent.</strong> Keep a copy for your conversation with our team.
      </p>
      <textarea
        readOnly
        value={text}
        ref={preview}
        rows={Math.min(14, text.split("\n").length + 3)}
        aria-label="Enquiry draft"
      />
      <div className="actions">
        <button type="button" className="button" onClick={copy}>
          Copy draft
        </button>
        <button type="button" className="text-action" onClick={save}>
          Download text <Arrow direction="down" width="17" />
        </button>
      </div>
      <p className="copy-status" role="status">
        {status}
      </p>
      <FormDestination intent={intent} />
      <div className="draft-tools">
        <button type="button" className="text-action" onClick={edit}>
          Edit details
        </button>
        <button type="button" className="text-action" onClick={clear}>
          Clear draft
        </button>
      </div>
    </section>
  );
}

interface EnquiryProps {
  intent: Intent;
  category?: string;
  service?: string;
}

export function Enquiry({ intent, category = "", service = "" }: EnquiryProps) {
  const [draft, setDraft] = useState<Draft>(() => ({
    ...initial,
    category: intent === "buy" && categories.some((item) => item.slug === category) ? category : "",
    service: intent === "service" && services.some((item) => item.slug === service) ? service : "",
  }));
  const [review, setReview] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const buy = intent === "buy",
    sell = intent === "sell",
    general = intent === "general";

  function input(key: keyof Draft) {
    return {
      value: draft[key],
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const field = event.currentTarget;
        field.setCustomValidity("");
        setDraft((previous) => ({ ...previous, [key]: field.value }));
      },
    };
  }

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = event.currentTarget;
    const required = fields.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
      "input[required],textarea[required]",
    );
    required.forEach((field) => field.setCustomValidity(field.value.trim() ? "" : "Please add some detail."));
    if (!fields.reportValidity()) return;
    setReview(compose(intent, draft));
  }

  function reopen(clear: boolean) {
    if (clear) setDraft(initial);
    setReview("");
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>("select,textarea,input")?.focus());
  }

  if (review)
    return (
      <DraftReview intent={intent} text={review} edit={() => reopen(false)} clear={() => reopen(true)} />
    );

  return (
    <form ref={form} className="enquiry-form" onSubmit={prepare} aria-label={labels[intent]}>
      <FormDestination intent={intent} />
      <p className="form-legend">Fields marked * are required.</p>
      <div className="field-grid">
        {(buy || sell) && (
          <label>
            Property type *
            <select required {...input("category")}>
              <option value="">Select a type</option>
              {categories.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
              {buy && <option value="unsure">Still exploring</option>}
            </select>
          </label>
        )}
        {buy && (
          <label>
            Purpose
            <select {...input("purpose")}>
              <option value="">Select a purpose</option>
              <option>Personal use</option>
              <option>Investment</option>
              <option>Business use</option>
              <option>Exploring options</option>
            </select>
          </label>
        )}
        {intent === "service" && (
          <label className="all-fields">
            Service *
            <select required {...input("service")}>
              <option value="">Select a service</option>
              {services.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
              <option value="unsure">Help me choose</option>
            </select>
          </label>
        )}
        {!general && (
          <>
            <label>
              {sell ? "Locality *" : buy ? "Preferred locality" : "Locality"}
              <input
                {...input("locality")}
                maxLength={100}
                required={sell}
                placeholder="Area or neighbourhood"
              />
            </label>
            {sell && (
              <div className="area-control">
                <label>
                  Approx. area
                  <input
                    type="number"
                    min=".01"
                    step="any"
                    inputMode="decimal"
                    {...input("area")}
                    placeholder="Size"
                  />
                </label>
                <label>
                  Unit
                  <select {...input("areaUnit")}>
                    <option>sq ft</option>
                    <option>sq yd</option>
                    <option>sq m</option>
                    <option>acres</option>
                    <option>guntas</option>
                  </select>
                </label>
              </div>
            )}
            <label>
              Time frame
              <select {...input("timeline")}>
                <option value="">Select timing</option>
                <option>As soon as practical</option>
                <option>Within 3 months</option>
                <option>Within 6 months</option>
                <option>Later this year</option>
                <option>Flexible</option>
              </select>
            </label>
          </>
        )}
        <label className="all-fields">
          {notes[intent]}
          {general && " *"}
          <textarea
            rows={4}
            maxLength={1200}
            {...input("note")}
            required={general}
            aria-describedby="brief-help"
          />
        </label>
        <p className="field-hint all-fields" id="brief-help">
          Leave out exact addresses, identity numbers, bank details and private documents.
        </p>
        <label>
          Your name
          <input autoComplete="name" maxLength={80} placeholder="Optional" {...input("name")} />
        </label>
        <label>
          Reply email or phone
          <input maxLength={120} placeholder="Optional" autoComplete="off" {...input("reply")} />
        </label>
      </div>
      <p className="form-privacy">
        We don’t send or store your draft. Copy or download it before leaving this page.{" "}
        <SiteLink href="/privacy-policy/">Privacy policy</SiteLink>
      </p>
      <button type="submit" className="button">
        Review draft <Arrow />
      </button>
    </form>
  );
}
