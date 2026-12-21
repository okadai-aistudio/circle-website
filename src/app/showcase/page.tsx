import PageHeading from "@/components/page-heading";
import ShowcaseCard from "@/components/showcase-card";
import { showcase } from "@/data/showcase";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
  "/showcase/",
  "岡大AIStudioのメンバーが自由な発想で作った作品を紹介します。公開に同意した個人・共同開発の作品を掲載しています。",
  "制作物",
);

export default function Showcase() {
  return (
    <>
      <PageHeading title="制作物" description="自由な発想から生まれた作品たち。" />
      <section className="content-section" aria-label="メンバーの制作物">
        <div className="container">
          <p className="project-intro">実用、趣味、遊びなど、目的やジャンルはさまざまです。制作者が公開に同意した個人・共同開発の作品を紹介します。</p>
          <div className="showcase-grid">
            {showcase.map((work) => <ShowcaseCard work={work} key={work.url} />)}
          </div>
          <p className="page-footnote"><a href={`${site.github}/projects/tree/main/showcase`} target="_blank" rel="noopener noreferrer">成果物紹介リポジトリ</a>でも作品を紹介しています。</p>
        </div>
      </section>
      <section className="content-section" aria-label="学習成果物">
        <div className="container">
          <div className="section-top">
            <h2>学習成果物</h2>
            <p>小さなプログラムや学習実験も、学びの記録として共有します。</p>
          </div>
          <p className="project-intro">C言語の学習プログラム21本をGitHubで公開しています。各章・節のコードを、学びの記録として紹介します。</p>
          <p className="page-footnote"><a href={`${site.github}/projects/tree/main/learning/curriculum`} target="_blank" rel="noopener noreferrer">C/C++の学習カリキュラムを見る（GitHub）</a></p>
          <p className="page-footnote"><a href={`${site.github}/projects/tree/main/learning`} target="_blank" rel="noopener noreferrer">学習成果物一覧・共有方法を見る（GitHub）</a></p>
        </div>
      </section>
    </>
  );
}
