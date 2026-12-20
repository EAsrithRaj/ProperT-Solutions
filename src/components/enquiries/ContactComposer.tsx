"use client";

import { SiteLink } from "@/components/SiteLink";
import { useSearchParams } from "next/navigation";
import { labels, type Intent } from "@/content/contact";
import { Arrow } from "@/components/Icons";
import { Enquiry } from "./Enquiry";

const choices: Intent[] = ["general", "buy", "service", "sell"];

export function ContactComposer() {
  const search = useSearchParams();
  const requested = search.get("intent");
  const intent = requested === "buy" || requested === "service" ? requested : "general";
  const category = search.get("category") || "";
  const service = search.get("service") || "";
  return (
    <div className="contact-composer">
      <h2>
        Prepare an <em>enquiry.</em>
      </h2>
      <nav className="intent-nav" aria-label="Enquiry type">
        {choices.map((option) => (
          <SiteLink
            key={option}
            href={
              option === "sell"
                ? "/list-your-property/"
                : option === "general"
                  ? "/contact/"
                  : `/contact/?intent=${option}`
            }
            scroll={option === "sell"}
            aria-current={option === intent ? "page" : undefined}
          >
            {labels[option]}
            {option === "sell" && <Arrow width="16" direction="out" />}
          </SiteLink>
        ))}
      </nav>
      <Enquiry
        key={`${intent}-${category}-${service}`}
        intent={intent}
        category={category}
        service={service}
      />
    </div>
  );
}
