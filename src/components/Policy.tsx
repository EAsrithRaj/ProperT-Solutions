import { SiteLink } from "@/components/SiteLink";
import type { ReactNode } from "react";
import { address, policies } from "@/content/site";

interface PolicyProps {
  title: string;
  introduction: string;
  sections: [string, ReactNode][];
}

export function Policy({ title, introduction, sections }: PolicyProps) {
  return (
    <div className="wrap policy-document section-space">
      <p className="label eyebrow">Website information</p>
      <h1>{title}</h1>
      <div className="policy-grid">
        <nav aria-label="Website policies">
          {policies.map((policy) => (
            <SiteLink
              href={policy.href}
              key={policy.href}
              aria-current={title === policy.title ? "page" : undefined}
            >
              {policy.title}
            </SiteLink>
          ))}
        </nav>
        <div>
          <p className="lead">{introduction}</p>
          {sections.map(([heading, content]) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <div className="body-copy">{content}</div>
            </section>
          ))}
          <section>
            <h2>Contact</h2>
            <p className="body-copy">
              For questions about this page, <SiteLink href="/contact/">contact ProperTsolutions</SiteLink> or
              write to our office.
            </p>
            <address>
              ProperTsolutions
              <br />
              {address.map((line) => (
                <span className="block" key={line}>
                  {line}
                </span>
              ))}
            </address>
          </section>
        </div>
      </div>
    </div>
  );
}
