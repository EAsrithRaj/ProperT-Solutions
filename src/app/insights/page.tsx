import { ArticleLink, EnquiryCTA, PageStart } from "@/components/Editorial";
import { articles } from "@/content/insights";
import { pageMeta } from "@/content/metadata";
import "./insights.css";

export const metadata = pageMeta(
  "Insights",
  "/insights/",
  "Practical reading for property visits, selling a home and planning your space in Hyderabad.",
);

export default function InsightsPage() {
  const [lead, ...others] = articles;
  return (
    <>
      <PageStart
        title={
          <>
            Property <em>insights.</em>
          </>
        }
        section="The ProperTsolutions journal"
        intro="Short, practical guides for your next viewing, conversation or building project."
      />
      <div className="wrap">
        <section className="journal-feature" aria-label="Featured guide">
          <ArticleLink article={lead} heading="h2" large eager />
        </section>
        <section className="journal-more section-space" aria-label="More guides">
          <div>
            <p className="label eyebrow">Further reading</p>
            <h2>
              In <em>the journal.</em>
            </h2>
          </div>
          <div className="journal-row">
            {others.map((article) => (
              <ArticleLink key={article.slug} article={article} />
            ))}
          </div>
        </section>
      </div>
      <EnquiryCTA>
        Have a <em>question?</em>
      </EnquiryCTA>
    </>
  );
}
