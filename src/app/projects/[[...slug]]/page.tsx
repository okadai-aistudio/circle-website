import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeading from "@/components/page-heading";
import ProjectContact from "@/components/project-contact";
import ProjectMedia from "@/components/project-media";
import { projects, projectHref, recruitingProjects, retiredProjectSlugs, type Project } from "@/data/projects";
import { pageMetadata } from "@/lib/page-metadata";
import ProjectList from "../project-list";

type Props = { params: Promise<{ slug?: string[] }> };
export const dynamicParams = false;

export function generateStaticParams() {
  // Always export /projects/, including when no projects are registered.
  const slugs = [...projects.map(({ slug }) => slug), ...retiredProjectSlugs];
  return [{ slug: [] }, ...slugs.map((slug) => ({ slug: [slug] }))];
}

async function resolveProjectRoute(params: Props["params"]) {
  const { slug = [] } = await params;
  if (slug.length === 0) return { type: "list" } as const;
  if (slug.length !== 1) notFound();

  const [id] = slug;
  if (retiredProjectSlugs.includes(id)) return { type: "retired", slug: id } as const;
  const project = projects.find((item) => item.slug === id);
  if (!project) notFound();
  return { type: "detail", project } as const;
}

const retiredMessage = "このプロジェクトの掲載は終了しました。";

export async function generateMetadata({ params }: Props) {
  const route = await resolveProjectRoute(params);
  if (route.type === "list") {
    return pageMetadata("/projects/", "岡大AIStudioで仲間を募集するプロジェクトや活動を探す。1人から立ち上げ、企画・開発・広報・運営などに参加できます。", "プロジェクト");
  }
  if (route.type === "retired") {
    return { ...pageMetadata(projectHref(route.slug), retiredMessage, "掲載終了"), robots: { index: false, follow: true } };
  }
  const { project } = route;
  return pageMetadata(projectHref(project.slug), project.description, project.name);
}

export default async function ProjectsPage({ params }: Props) {
  const route = await resolveProjectRoute(params);
  if (route.type === "list") return <ProjectList />;
  if (route.type === "detail") return <ProjectDetail project={route.project} />;

  return (
    <>
      <PageHeading title="掲載終了" description={retiredMessage} />
      <section className="content-section">
        <div className="container prose">
          <p>このプロジェクトのメンバー募集も終了しました。</p>
          <Link href="/projects/" className="text-arrow">← プロジェクト一覧へ</Link>
        </div>
      </section>
    </>
  );
}

function ProjectDetail({ project }: { project: Project }) {
  return (
    <>
      <PageHeading title={project.name} description={project.description} />
      <section className="content-section">
        <div className="container project-full">
          <Link href="/projects/" className="text-arrow">← プロジェクト一覧</Link>
          <p className="recruit-status">{project.activityStatus} / {project.recruitmentStatus}</p>
          {project.image && <ProjectMedia image={project.image} eager />}
          {project.introduction.length > 0 && (
            <div className="project-description">
              {project.introduction.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
          )}
          <h2>目的</h2>
          <p>{project.purpose}</p>
          <h2>活動内容</h2>
          <p>{project.activity}</p>
          <Link href="/activities/#venue" className="text-arrow">基本の活動場所を確認する <span aria-hidden="true">→</span></Link>
          <a className="text-arrow" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            GitHubの登録情報 <span aria-hidden="true">↗</span>
          </a>
          <p className="page-footnote">最終更新日：{project.updated}</p>
        </div>
      </section>

      {project.recruitment && recruitingProjects.includes(project) ? (
        <section className="content-section tinted">
          <div className="container project-full">
            <h2>募集する役割</h2>
            <div className="recruit-grid">
              {project.roles.map((role) => (
                <article className="recruit-card" key={role.name}>
                  <h3>{role.name}</h3>
                  <p>{role.description}</p>
                </article>
              ))}
            </div>
            <p>{project.recruitment.experience}</p>
            <p>活動場所：{project.recruitment.location}</p>
            <p>活動頻度：{project.recruitment.frequency}</p>
            <h2>参加方法</h2>
            <ProjectContact />
          </div>
        </section>
      ) : (
        <section className="content-section tinted" aria-label="募集状況">
          <div className="container project-full">
            <p>現在、このプロジェクトのメンバー募集は行っていません。</p>
          </div>
        </section>
      )}
    </>
  );
}
