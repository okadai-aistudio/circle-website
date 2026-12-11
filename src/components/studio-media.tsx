import SiteIcon, { type SiteIconName } from "@/components/site-icon";

type StudioMediaProps = {
  image?: { src: string; alt: string; width?: number; height?: number };
  width: number;
  height: number;
  icon: SiteIconName;
  eager?: boolean;
};

export default function StudioMedia({ image, width, height, icon, eager }: StudioMediaProps) {
  return (
    <div className="studio-media" style={{ aspectRatio: `${width} / ${height}` }}>
      {image ? (
        <img src={image.src} alt={image.alt} width={image.width ?? width} height={image.height ?? height} loading={eager ? "eager" : "lazy"} />
      ) : (
        <div className="studio-placeholder" aria-hidden="true"><SiteIcon name={icon} size={64} /></div>
      )}
    </div>
  );
}
