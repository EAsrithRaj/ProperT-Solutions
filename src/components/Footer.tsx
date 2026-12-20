import { SiteLink } from "@/components/SiteLink";
import { mainLinks, policies, mapUrl, address } from "@/content/site";
import { Brand } from "./Brand";
import { Arrow } from "./Icons";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div>
            <SiteLink href="/" aria-label="ProperTsolutions home">
              <Brand />
            </SiteLink>
            <p className="footer-tag">
              Beyond Properties.
              <br />
              <em>Towards Possibilities.</em>
            </p>
          </div>
          <nav className="footer-links" aria-label="Footer">
            {mainLinks.map(({ href, title }) => (
              <SiteLink key={href} href={href}>
                {title}
              </SiteLink>
            ))}
            <SiteLink href="/contact/">Contact Us</SiteLink>
          </nav>
          <div className="footer-office">
            <p className="label">Hyderabad office</p>
            <address>
              {address.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="text-action">
              Get directions <Arrow direction="out" />
            </a>
          </div>
        </div>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} ProperTsolutions</span>
          <nav aria-label="Policies">
            {policies.map(({ title, href }) => (
              <SiteLink key={href} href={href}>
                {title}
              </SiteLink>
            ))}
          </nav>
          <a href="#top">
            Back to top <Arrow direction="up" width="15" />
          </a>
        </div>
      </div>
    </footer>
  );
}
