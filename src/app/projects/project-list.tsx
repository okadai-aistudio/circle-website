import Link from "next/link";
import PageHeading from "@/components/page-heading";
import ProjectCard from "@/components/project-card";
import { projects, recruitingProjects } from "@/data/projects";

export default function ProjectList() {
  const others = projects.filter((project) => !recruitingProjects.includes(project));
  return (
    <>
      <PageHeading title="プロジェクト" description="興味のある活動を見つけて、仲間と一緒に挑戦しよう。" />
      <section className="content-section">
        <div className="container">
          <h2>募集中のプロジェクト</h2>
          <p className="project-intro">開発だけでなく、企画・デザイン・広報・運営など、さまざまな形で参加できます。</p>
          {recruitingProjects.length ? <div className="recruit-grid project-grid">{recruitingProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div> : <p className="recruit-card">現在、掲載する募集情報を準備しています。アイデアや参加についてはお気軽にご相談ください。</p>}
          {others.length > 0 && <><h2>その他のプロジェクト</h2><div className="recruit-grid project-grid">{others.map((project) => <ProjectCard key={project.slug} project={project} />)}</div></>}
          <p className="page-footnote">完成した作品や個人制作は <Link href="/showcase/">制作物紹介</Link> へ。</p>
        </div>
      </section>
      <section className="highlight-section">
        <div className="container highlight-inner">
          <div>
            <h2>作りたいものがある？</h2>
            <p>1人からプロジェクトを立ち上げ、必要な仲間を募集できます。</p>
          </div>
          <Link href="/projects/new/" className="primary-link">立ち上げ方法を見る <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}
