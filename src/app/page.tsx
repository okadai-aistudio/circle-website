import Link from "next/link";
import EventCard from "@/components/event-card";
import ParticipationFaq from "@/components/participation-faq";
import ProjectCard from "@/components/project-card";
import ShowcaseCard from "@/components/showcase-card";
import SiteIcon, { type SiteIconName } from "@/components/site-icon";
import StudioMedia from "@/components/studio-media";
import { recruitingProjects } from "@/data/projects";
import { events } from "@/data/events";
import { showcase } from "@/data/showcase";
import { scheduleHref } from "@/data/site";
import { studioImages } from "@/data/studio-media";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
  "/",
  "岡大AIStudioは岡山大学の学生有志による非公認サークルです。AIを活用し、Webサービスの開発・公開・運営に取り組みます。",
);

const activities: { title: string; detail: string; id: string; icon: SiteIconName; tone: string }[] = [
  { title: "Webアプリ開発", detail: "個人でもチームでも、試作から改善まで。", id: "development", icon: "code", tone: "blue" },
  { title: "勉強会", detail: "AIやプログラミングなど、開発に役立つ知識を学ぶ。", id: "study", icon: "book", tone: "yellow" },
  { title: "情報交換", detail: "ニュースやアイデアを持ち寄り、開発の相談をする。", id: "exchange", icon: "chat", tone: "green" },
  { title: "成果発表", detail: "希望する人が、作品や開発中の発見を共有する。", id: "showcase", icon: "presentation", tone: "purple" },
];

export default function Home() {
  const featuredWork = showcase[0];

  return (
    <>
      <section className="home-hero">
        <div className="container">
          <div className="hero-copy">
            <p className="hero-kicker">岡大AIStudio ｜ 岡山大学の非公認サークル</p>
            <h1><span>AIでつくる。</span><span>使う人と育てる。</span></h1>
            <p>Webサービスを企画し、AIを活用して開発。公開したら、使ってくれる人を探し、その声をもとに改善します。文理を問わず、初心者も歓迎です。</p>
            <div className="action-group">
              <Link href={scheduleHref} className="primary-link">活動予定を見る <SiteIcon name="arrow" size={18} /></Link>
              <Link href="/join/" className="secondary-link">参加案内</Link>
              <Link href="/about/" className="text-arrow">私たちについて</Link>
            </div>
          </div>
          <div className="hero-media tone-blue">
            <StudioMedia image={studioImages.hero} width={1672} height={941} icon="idea" eager />
          </div>
        </div>
      </section>

      <section className="content-section lifecycle">
        <div className="container">
          <h2>開発から、公開後の運営まで</h2>
          <p>たとえば、サークルの練習日を決めるWebアプリなら。</p>
          <div className="three-grid">
            <article>
              <h3><span>01</span> 開発</h3>
              <p>「全員の空き時間を集めるのが大変」。そんな悩みから、AIと一緒に日程を選ぶ画面を試作し、集計結果が正しいか確かめます。</p>
            </article>
            <article>
              <h3><span>02</span> 公開</h3>
              <p>スマホで回答できるか、誰に回答が見えるかを確認。Web上に公開して、練習日を決める人にURLを届けます。</p>
            </article>
            <article>
              <h3><span>03</span> 運営</h3>
              <p>ほかの団体にも紹介し、「回答を後から直したい」といった声をもとに機能を改善。不具合にも対応します。</p>
            </article>
          </div>
          <Link href="/activities/#development" className="text-arrow section-link">活動内容を詳しく見る →</Link>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="section-top"><h2>イベント</h2></div>
          <ul className="event-grid" role="list">
            {events.map((event) => <li key={event.slug}><EventCard event={event} /></li>)}
          </ul>
          <Link href="/events/" className="text-arrow section-link">イベント一覧を見る <SiteIcon name="arrow" size={18} /></Link>
        </div>
      </section>

      <section className="content-section tinted">
        <div className="container">
          <div className="section-top">
            <h2>Web開発の学び方</h2>
            <p>AIが提案したコードを動かし、意図どおりに使えるか自分で確かめます。</p>
          </div>
          <div className="learning-media tone-green">
            <StudioMedia image={studioImages.learning} width={1920} height={1080} icon="code" />
          </div>
          <Link href="/learning/" className="text-arrow section-link">学習の進め方を見る <SiteIcon name="arrow" size={18} /></Link>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="section-top"><h2>ふだんの活動</h2></div>
          <ul className="home-activities" role="list">
            {activities.map((activity) => (
              <li key={activity.id}>
                <Link href={`/activities/#${activity.id}`} className={`activity-link tone-${activity.tone}`}>
                  <span className="icon-tile"><SiteIcon name={activity.icon} /></span>
                  <span><strong>{activity.title}</strong><span>{activity.detail}</span></span>
                  <SiteIcon name="arrow" size={18} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="content-section project-band">
        <div className="container">
          <div className="section-top">
            <h2>募集中のプロジェクト</h2>
          </div>
          {recruitingProjects.length > 0 ? (
            <div className="recruit-grid project-grid">{recruitingProjects.slice(0, 3).map((project) => <ProjectCard project={project} key={project.slug} />)}</div>
          ) : <p className="recruit-card">現在、掲載する募集情報を準備しています。</p>}
          <div className="action-group section-link">
            <Link href="/projects/" className="primary-link">プロジェクト一覧 <SiteIcon name="arrow" size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="section-top"><h2>メンバーの制作物</h2></div>
          {featuredWork && (
            <div className="showcase-grid">
              <ShowcaseCard work={featuredWork} featured />
            </div>
          )}
          <Link href="/showcase/" className="text-arrow section-link">制作物を見る <SiteIcon name="arrow" size={18} /></Link>
        </div>
      </section>

      <section className="content-section" aria-labelledby="home-faq-title">
        <div className="container split-layout">
          <div>
            <h2 id="home-faq-title">よくある質問</h2>
            <Link href="/join/#faq" className="text-arrow">参加案内のQ&Aをすべて見る →</Link>
          </div>
          <ParticipationFaq preview />
        </div>
      </section>

    </>
  );
}
