import { contact } from "@/content/contact";
import { address, mapUrl } from "@/content/site";
import { Arrow } from "@/components/Icons";

export function Office() {
  return (
    <div className="office">
      <h2 className="label eyebrow">Hyderabad office</h2>
      <address>
        {address.map((line) => (
          <span className="block" key={line}>
            {line}
          </span>
        ))}
      </address>
      <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="text-action">
        Get directions <Arrow direction="out" />
      </a>
      <dl>
        <div>
          <dt>Phone</dt>
          <dd>
            {contact.phone ? (
              <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}>{contact.phone}</a>
            ) : (
              <span>Number pending</span>
            )}
          </dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd>
            {contact.email ? (
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            ) : (
              <span>Address pending</span>
            )}
          </dd>
        </div>
      </dl>
    </div>
  );
}
