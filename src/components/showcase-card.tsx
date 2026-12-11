import SiteIcon from "@/components/site-icon";
import StudioMedia from "@/components/studio-media";
import type { Showcase } from "@/data/showcase";

export default function ShowcaseCard({ work, featured = false }: { work: Showcase; featured?: boolean }) {
  const Title = featured ? "h3" : "h2";

  return (
    <article className="media-card showcase-card">
      <div className="showcase-media tone-blue">
        <StudioMedia image={work.image} width={1600} height={900} icon="presentation" />
      </div>
      <div className="media-card-content">
        <Title>{work.name}</Title>
        <p>{work.description}</p>
        <p className="work-category">{work.category}</p>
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
