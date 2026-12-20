"use client";

import { useState } from "react";
import Image from "next/image";
import { SiteLink } from "@/components/SiteLink";
import { categories, propertyUrl } from "@/content/properties";
import { Arrow } from "../Icons";

export function PropertyShowcase() {
  const [active, setActive] = useState(0);
  const [visited, setVisited] = useState([0]);
  const [loaded, setLoaded] = useState([0]);
  const current = categories[active];
  const preview = loaded.includes(active) ? active : loaded[loaded.length - 1];
  function show(index: number) {
    setVisited((previous) => (previous.includes(index) ? previous : [...previous, index]));
    setActive(index);
  }
  return (
    <div className="showcase">
      <nav aria-label="Property types" className="category-menu">
        {categories.map(({ slug, name }, i) => (
          <SiteLink
            key={slug}
            className="index-link"
            data-current={active === i}
            href={propertyUrl(slug)}
            onPointerEnter={(event) => {
              if (event.pointerType !== "touch") show(i);
            }}
            onFocus={() => show(i)}
          >
            <span className="index-count" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="index-title">{name}</span>
            <Arrow direction="out" width="26" height="26" />
          </SiteLink>
        ))}
      </nav>
      <figure>
        <SiteLink
          href={propertyUrl(current.slug)}
          aria-label={`Explore ${current.name}`}
          className="showcase-photo"
        >
          {categories.map(
            ({ image, slug }, i) =>
              visited.includes(i) && (
                <Image
                  alt=""
                  key={slug}
                  fill
                  sizes="(max-width: 800px) 90vw, 50vw"
                  src={`/images/${i === 0 ? "villa" : image}.webp`}
                  onLoad={() => setLoaded((prev) => (prev.includes(i) ? prev : [...prev, i]))}
                  data-selected={preview === i}
                />
              ),
          )}
        </SiteLink>
        <figcaption className="caption">
          <span>{current.examples}</span>
          <span>Illustration only</span>
        </figcaption>
      </figure>
    </div>
  );
}
