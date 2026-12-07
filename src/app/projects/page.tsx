import Link from "next/link";
import PageHeading from "@/components/page-heading";
import ProjectCard from "@/components/project-card";
import { projects, recruitingProjects } from "@/data/projects";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/projects/", "岡大AIStudioで仲間を募集するプロジェクトや活動を探す。1人から立ち上げ、企画・開発・広報・運営などに参加できます。", "プロジェクト");

export default function Projects() {
  const others = projects.filter((project) => !recruitingProjects.includes(project));
  return (
    <>
      <PageHeading english="OUR PROJECTS" title="プロジェクト" description="興味のある活動を見つけて、仲間と一緒に挑戦しよう。" />
      <section className="content-section">
        <div className="container">
          <h2>募集中のプロジェクト</h2>
          <p className="project-intro">開発だけでなく、企画・デザイン・広報・運営など、さまざまな形で参加できます。</p>
          {recruitingProjects.length ? <div className="recruit-grid">{recruitingProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div> : <p className="recruit-card">現在、掲載する募集情報を準備しています。アイデアや参加についてはお気軽にご相談ください。</p>}
          {others.length > 0 && <><h2>その他のプロジェクト</h2><div className="recruit-grid">{others.map((project) => <ProjectCard key={project.slug} project={project} />)}</div></>}
          <p className="page-footnote">完成した作品や個人制作は <Link href="/showcase/">制作物紹介</Link> へ。</p>
        </div>
      </section>
      <section className="highlight-section"><div className="container highlight-inner"><div><h2>作りたいものがある？</h2><p>1人からプロジェクトを立ち上げ、必要な仲間を募集できます。</p></div><Link href="/projects/new/" className="secondary-link">立ち上げ方法を見る →</Link></div></section>
    </>
  );
}
