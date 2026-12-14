import StudioMedia from "@/components/studio-media";
import type { Project } from "@/data/projects";

export default function ProjectMedia({ image, eager }: { image: NonNullable<Project["image"]>; eager?: boolean }) {
  return (
    <div className="project-media tone-blue">
      <StudioMedia image={image} width={1600} height={900} icon="presentation" eager={eager} />
    </div>
  );
}
