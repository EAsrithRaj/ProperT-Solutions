import { notFound } from "next/navigation";
import { Action, ArticleLink, ArticleMeta, Back, Picture, EnquiryCTA, pad } from "@/components/Editorial";
import { PrintButton } from "@/components/PrintButton";
import { pageMeta, type SlugPage } from "@/content/metadata";
import { articles, articleUrl } from "@/content/insights";
import { services, serviceUrl } from "@/content/services";
import "../insights.css";

export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

async function resolveArticle({ params }: SlugPage) {
  const { slug } = await params;
  return articles.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: SlugPage) {
  const item = await resolveArticle(props);
  return pageMeta(item.title, articleUrl(item.slug), item.deck, true);
}

export default async function ArticlePage(props: SlugPage) {
  const item = await resolveArticle(props);
  const next = articles[(articles.indexOf(item) + 1) % articles.length];
  const related = services.find((service) => service.slug === item.related)!;
  return (
    <>
      <div className="wrap">
        <article className="article">
          <div className="article-toolbar">
            <Back href="/insights/" name="All insights" />
            <PrintButton />
          </div>
          <header>
            <ArticleMeta article={item} />
            <h1>{item.title}</h1>
            <p className="lead">{item.deck}</p>
          </header>
          <figure>
            <Picture art={item.image} sizes="(max-width: 1422px) 90vw, 1280px" priority />
            <figcaption className="caption">
              <span>ProperTsolutions · Field notes</span>
              <span>Illustrative image</span>
            </figcaption>
          </figure>
          <div className="article-layout">
            <nav aria-label="In this guide">
              <h2 className="label eyebrow">In this guide</h2>
              {item.sections.map((section, index) => (
                <a href={`#part-${index + 1}`} key={section.heading}>
                  <span className="index-count">{pad(index + 1)}</span>
                  {section.heading}
                </a>
              ))}
            </nav>
            <div className="article-text">
              <p>{item.opening}</p>
              {item.sections.map(({ heading, paragraphs }, index) => (
                <section key={heading} id={`part-${index + 1}`}>
                  <h2>{heading}</h2>
                  {paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </section>
              ))}
              <aside className="article-question">
                <p className="label eyebrow">One question to take away</p>
                <p>{item.prompt}</p>
              </aside>
              <p className="article-footnote">
                For general information. Ask an appropriate professional about the details of your property.
              </p>
              <div className="article-service">
                <span>Related service</span>
                <Action href={serviceUrl(related.slug)}>{related.name}</Action>
              </div>
            </div>
          </div>
        </article>
        <aside className="next-story">
          <p className="label eyebrow">Read next</p>
          <ArticleLink article={next} />
        </aside>
      </div>
      <EnquiryCTA>
        Let’s talk about <em>your plans.</em>
      </EnquiryCTA>
    </>
  );
}
