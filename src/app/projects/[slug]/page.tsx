import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeading from "@/components/page-heading";
import ProjectContact from "@/components/project-contact";
import { projects, projectHref, recruitingProjects } from "@/data/projects";
import { pageMetadata } from "@/lib/page-metadata";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return pageMetadata(projectHref(slug), project.description, project.name);
}

export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return (
    <>
      <PageHeading english="PROJECT" title={project.name} description={project.description} />
      <section className="content-section"><div className="container project-full">
        <Link href="/projects/" className="text-arrow">← プロジェクト一覧</Link>
        <p className="recruit-status">{project.activityStatus} / {project.recruitmentStatus}</p>
        <h2>目的</h2><p>{project.purpose}</p>
        <h2>活動内容</h2><p>{project.activity}</p>
        {recruitingProjects.includes(project) ? <>
          <h2>募集する役割</h2>
          <div className="recruit-grid">{project.roles.map((role) => <article className="recruit-card" key={role.name}><h3>{role.name}</h3><p>{role.description}</p></article>)}</div>
          <p>{project.experience}</p><h2>参加方法</h2><ProjectContact />
        </> : <p>現在、このプロジェクトのメンバー募集は行っていません。</p>}
        {project.githubUrl && <p><a className="text-arrow" href={project.githubUrl} target="_blank" rel="noopener noreferrer">公開GitHubリポジトリ ↗</a></p>}
        <p className="page-footnote">最終更新日：{project.updated}</p>
      </div></section>
    </>
  );
}
