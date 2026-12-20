import "./home.css";
import { HomeContent } from "@/components/home/HomeContent";
import { HeroArt } from "@/components/hero/HeroArt";
import { SiteLink } from "@/components/SiteLink";
import { BrandIntro } from "@/components/BrandIntro";
import { Arrow } from "@/components/Icons";

import { pageMeta } from "@/content/metadata";

export const metadata = pageMeta(
  "Real Estate Services in Hyderabad",
  "/",
  "Explore homes, commercial spaces, land and property services across Hyderabad, from initial visits to project delivery.",
);

export default function Home() {
  return (
    <>
      <BrandIntro />
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-content">
            <p className="label eyebrow">Integrated Real Estate Solutions</p>
            <h1>
              Beyond Properties.
              <br />
              <em>Towards Possibilities.</em>
            </h1>
            <p className="hero-description">
              From finding the right property to making it your own, we bring real estate services together
              across Hyderabad.
            </p>
            <div className="actions">
              <SiteLink href="/properties/" className="button">
                Explore Properties <Arrow direction="out" />
              </SiteLink>
              <SiteLink href="/services/" className="text-action">
                Our Services <Arrow direction="out" />
              </SiteLink>
            </div>
          </div>
          <HeroArt />
        </div>
        <div className="wrap hero-base">
          <a href="#businesses" className="label">
            <Arrow direction="down" width="16" /> Scroll to explore
          </a>
          <button className="replay" type="button" data-replay>
            Replay intro
          </button>
        </div>
      </section>
      <HomeContent />
    </>
  );
}
