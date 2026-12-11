import SiteIcon from "@/components/site-icon";
import type { Showcase } from "@/data/showcase";

export default function ShowcaseCard({ work, featured = false }: { work: Showcase; featured?: boolean }) {
  const Title = featured ? "h3" : "h2";

  return (
    <article className={featured ? "showcase-card showcase-card-featured" : "showcase-card"}>
      {work.image ? (
        <div className="showcase-art showcase-art-image"><img {...work.image} loading="lazy" /></div>
      ) : (
        <div className="showcase-art" aria-hidden="true">
          <div className="showcase-cover">
            <span className="showcase-cover-dots"><i /><i /><i /></span>
            <strong>{work.name}</strong>
          </div>
        </div>
      )}
      <div className="showcase-detail">
        <p className="work-category">{work.category}</p>
        <Title>{work.name}</Title>
        <p>{work.description}</p>
        <p>{work.creator}</p>
        {work.status && <p className="work-status">{work.status}</p>}
        <div className="action-group">
          <a href={work.url} target="_blank" rel="noopener noreferrer" className="text-arrow" aria-label={`作品を見る（${work.name}、新しいタブ）`}>作品を見る <SiteIcon name="external" size={16} /></a>
          {work.githubUrl && (
            <a href={work.githubUrl} target="_blank" rel="noopener noreferrer" className="text-arrow" aria-label={`GitHub（${work.name}、新しいタブ）`}>GitHub <SiteIcon name="external" size={16} /></a>
          )}
        </div>
      </div>
    </article>
  );
}
