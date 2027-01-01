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
import { activityLocation, scheduleHref, site } from "@/data/site";
import { studioImages } from "@/data/studio-media";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
  "/",
  "岡大AIStudioは岡山大学の学生有志による非公認AI開発サークルです。文理や経験を問わず、AIを学び、自由に開発し、成果を共有します。",
);

const fields = [
  { title: "Web・アプリ", detail: "欲しかったサービスを形に。", image: "web", icon: "devices", tone: "blue" },
  { title: "AI", detail: "AIの可能性を探り、新しいものをつくる。", image: "ai", icon: "network", tone: "green" },
  { title: "ゲーム・エンタメ", detail: "自分のアイデアで、遊びをつくる。", image: "games", icon: "game", tone: "yellow" },
  { title: "自由なものづくり", detail: "分野にとらわれず、好きなものを。", image: "making", icon: "shapes", tone: "purple" },
] as const;

const activities: { title: string; detail: string; id: string; icon: SiteIconName; tone: string }[] = [
  { title: "自由開発", detail: "作りたいものを、自分のペースで形にする。", id: "development", icon: "code", tone: "blue" },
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
            <p className="hero-kicker">岡山大学の学生によるAI開発コミュニティ</p>
            <h1><span>誰もが、</span><span>自由に創造できる。</span></h1>
            <p className="hero-tagline">{site.tagline}</p>
            <p>文理や経験を問わず、AIやものづくりに興味を持つ学生が集まり、個人でも仲間とでも、自由に作って共有する場所を目指しています。</p>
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

      <div className="container">
        <Link href={scheduleHref} className="schedule-banner tone-blue">
          <span className="icon-tile"><SiteIcon name="calendar" size={28} /></span>
          <span><strong>活動予定をチェック</strong><span>開催日時と基本の活動場所を確認できます。</span></span>
          <SiteIcon name="arrow" size={20} />
        </Link>
      </div>

      <section className="content-section">
        <div className="container">
          <div className="section-top"><h2>イベント</h2></div>
          <ul className="event-grid" role="list">
            {events.map((event) => <li key={event.slug}><EventCard event={event} /></li>)}
          </ul>
          <Link href="/events/" className="text-arrow section-link">イベント一覧を見る <SiteIcon name="arrow" size={18} /></Link>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="section-top">
            <h2>何をつくってみたい？</h2>
            <p>身近なアイデアから、まだ誰も見たことのないものまで。</p>
          </div>
          <ul className="field-grid" role="list">
            {fields.map((field) => (
              <li className={`field-card tone-${field.tone}`} key={field.image}>
                <StudioMedia image={studioImages[field.image]} width={1600} height={1200} icon={field.icon} />
                <div className="field-copy"><h3>{field.title}</h3><p>{field.detail}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="content-section tinted">
        <div className="container">
          <div className="section-top">
            <h2>まず、作ってみる。</h2>
            <p>作りたいものから始めて、試すうちに出会った疑問を仲間と考える。AIも活用しながら、必要な知識や技術を身につけていきます。</p>
          </div>
          <div className="learning-media tone-green">
            <StudioMedia image={studioImages.learning} width={1920} height={1080} icon="code" />
          </div>
          <Link href="/about/" className="text-arrow section-link">私たちの考え方 <SiteIcon name="arrow" size={18} /></Link>
          <p className="page-footnote">学習の進め方は<Link href="/learning/">学習ページ</Link>へ。メンバーの<Link href="/showcase/#learning-outcomes">学習成果物</Link>も公開しています。</p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="section-top"><h2>学ぶ。つくる。つながる。</h2></div>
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
            <p>興味のある活動に加わったり、自分のアイデアで仲間を募ったりできます。</p>
          </div>
          {recruitingProjects.length > 0 ? (
            <div className="recruit-grid project-grid">{recruitingProjects.slice(0, 3).map((project) => <ProjectCard project={project} key={project.slug} />)}</div>
          ) : <p className="recruit-card">現在、掲載する募集情報を準備しています。</p>}
          <div className="action-group section-link">
            <Link href="/projects/" className="primary-link">プロジェクト一覧 <SiteIcon name="arrow" size={18} /></Link>
            <Link href="/projects/new/" className="secondary-link">立ち上げ案内</Link>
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

      <section className="content-section home-join">
        <div className="container">
          <span className="join-icon"><SiteIcon name="door" size={35} /></span>
          <h2>最初の一歩は、気軽に。</h2>
          <p>初心者歓迎。{activityLocation.dropIn}</p>
          <p>基本の活動場所は、全曜日とも{activityLocation.main}です。<Link href="/activities/#venue">活動場所の案内を見る</Link></p>
          <p>当日の居場所は公式X・InstagramのDMへ。場所や日時の変更・中止は<a href={site.x} target="_blank" rel="noopener noreferrer">公式X</a>でお知らせします。</p>
          <div className="action-group">
            <Link href={scheduleHref} className="primary-link">活動予定を見る <SiteIcon name="arrow" size={18} /></Link>
            <Link href="/join/" className="text-arrow">参加案内を見る <SiteIcon name="arrow" size={18} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
