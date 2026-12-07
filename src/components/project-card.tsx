import Link from "next/link";
import { projectHref, type Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="recruit-card">
      <p className="recruit-status">{project.activityStatus} / {project.recruitmentStatus}</p>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      {project.roles.length > 0 && <ul className="role-tags" aria-label="活動分野">{project.roles.map((role) => <li key={role.name}>{role.name}</li>)}</ul>}
      <p>{project.experience}</p>
      <Link href={projectHref(project.slug)} className="text-arrow">詳細を見る（{project.name}） <span aria-hidden="true">→</span></Link>
    </article>
  );
}
