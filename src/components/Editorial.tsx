import Image from "next/image";
import { SiteLink } from "@/components/SiteLink";
import { Arrow } from "./Icons";
import { articles, articleUrl, minutes, type Article } from "@/content/insights";
import { illustrations, type Artwork } from "@/content/images";

export function Picture({
  art,
  priority = false,
  decorative = false,
  className = "",
  sizes = "(max-width: 800px) 90vw, 48vw",
}: {
  art: Artwork;
  priority?: boolean;
  decorative?: boolean;
  className?: string;
  sizes?: string;
}) {
  return (
    <span className={`picture ${className}`}>
      <Image
        src={`/images/${art}.webp`}
        fill
        sizes={sizes}
        alt={decorative ? "" : `Illustration. ${illustrations[art]}`}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
    </span>
  );
}

export function Action({
  href,
  children,
  solid = false,
}: {
  href: string;
  children: React.ReactNode;
  solid?: boolean;
}) {
  return (
    <SiteLink href={href} className={solid ? "button" : "text-action"}>
      {children} <Arrow direction="out" />
    </SiteLink>
  );
}

export function PageStart({
  section,
  title,
  intro,
  children,
}: {
  section: string;
  title: React.ReactNode;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="wrap page-start">
      <p className="label eyebrow">{section}</p>
      <div>
        <h1>{title}</h1>
        {intro && <p className="lead">{intro}</p>}
      </div>
      {children}
    </header>
  );
}

export function Back({ href, name }: { href: string; name: string }) {
  return (
    <SiteLink className="back-link label" href={href}>
      <Arrow direction="left" width="17" /> {name}
    </SiteLink>
  );
}

export function EnquiryCTA({
  href = "/contact/",
  action = "Contact Us",
  children,
}: {
  href?: string;
  action?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="closing">
      <div className="wrap closing-inner">
        <div className="closing-sun" aria-hidden="true" />
        <h2>
          {children ?? (
            <>
              Let’s talk <em>property.</em>
            </>
          )}
        </h2>
        <Action href={href} solid>
          {action}
        </Action>
      </div>
    </section>
  );
}

export const pad = (number: number) => String(number).padStart(2, "0");

export function IndexLink({
  href,
  title,
  subtitle,
  index,
}: {
  href: string;
  title: string;
  subtitle?: string;
  index?: number;
}) {
  return (
    <SiteLink href={href} className="index-link">
      {index !== undefined && (
        <span className="index-count" aria-hidden="true">
          {pad(index)}
        </span>
      )}
      <span className="index-title">
        {title}
        {subtitle && <small>{subtitle}</small>}
      </span>
      <Arrow direction="out" width="25" height="25" />
    </SiteLink>
  );
}

export function ArticleMeta({ article }: { article: Article }) {
  return (
    <span className="byline label">
      {article.topic}
      <span aria-hidden="true" />
      {minutes(article)} min read
    </span>
  );
}

export function ArticleLink({
  article,
  large = false,
  eager = false,
  heading: Heading = "h3",
}: {
  article: Article;
  large?: boolean;
  eager?: boolean;
  heading?: "h2" | "h3";
}) {
  return (
    <SiteLink className={`story-link ${large ? "story-large" : ""}`} href={articleUrl(article.slug)}>
      <Picture
        art={article.image}
        priority={eager}
        sizes={large ? "(max-width: 800px) 90vw, 52vw" : "(max-width: 800px) 32vw, 18vw"}
        decorative
      />
      <div>
        <ArticleMeta article={article} />
        <Heading className="story-title">
          {article.title} <Arrow direction="out" />
        </Heading>
        {large && <p>{article.deck}</p>}
      </div>
    </SiteLink>
  );
}

export function Reading({ slug }: { slug: string }) {
  const article = articles.find((item) => item.slug === slug)!;
  return (
    <aside className="reading" aria-label="Related reading">
      <p className="label eyebrow">Related reading</p>
      <ArticleLink article={article} />
    </aside>
  );
}

export const imageNotice = "Illustrative examples only. No properties are currently advertised on this site.";
