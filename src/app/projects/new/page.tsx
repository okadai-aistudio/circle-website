import Link from "next/link";
import PageHeading from "@/components/page-heading";
import ProjectContact from "@/components/project-contact";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/projects/new/", "1人から始められる岡大AIStudioのプロジェクト制度。アイデアを持ち寄り、必要な仲間を募集できます。", "プロジェクトを立ち上げる");

export default function NewProject() {
  return (
    <>
      <PageHeading title="プロジェクトを立ち上げる" description="あなたのアイデアから、新しい活動を始めよう。" />
      <section className="content-section">
        <div className="container split-layout">
          <h2>1人から、自由に。</h2>
          <div className="prose">
            <p>アイデア段階でも、開発途中でも、公開済みのサービスでも提案できます。最初は個人で活動し、仲間が見つかったら共同活動に移行しても構いません。</p>
            <p>企画・開発・デザイン・広報・運営など、必要な役割を募集できます。継続活動ではGitHubを基本とし、未経験者も使い方を学べるよう支援します。見学・相談時にGitHubは不要です。</p>
            <Link href="/projects/" className="text-arrow">プロジェクト一覧へ <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="content-section tinted">
        <div className="container split-layout">
          <h2>立ち上げの相談</h2>
          <ProjectContact />
        </div>
      </section>
    </>
  );
}
