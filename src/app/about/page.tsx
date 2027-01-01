import Link from "next/link";
import PageHeading from "@/components/page-heading";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
  "/about/",
  "岡大AIStudioの設立背景、知能の民主化、実践を通じた学び、理念と7つの価値観を紹介します。",
  "私たちについて",
);

const values = [
  { name: "自由", description: "制作の目的や分野を、自分で選ぶ。" },
  { name: "開放性", description: "経験や文理を問わず、興味を持った人を歓迎する。" },
  { name: "分野横断", description: "分野の異なる仲間が、それぞれの知識や興味を持ち寄る。" },
  { name: "実践", description: "制作や試行錯誤を通じて学ぶ。" },
  { name: "創造", description: "枠にとらわれず、自分の発想を形にする。" },
  { name: "交流", description: "日常的に集まり、アイデアや発見を共有する。" },
  { name: "着実な挑戦", description: "失敗を恐れず、うまくいかないときも焦らず、自分のペースで挑戦を続ける。" },
];

export default function About() {
  return (
    <>
      <PageHeading title="私たちについて" description="岡大AIStudioの設立背景と活動理念。" />

      <section className="content-section">
        <div className="container about-story">
          <div className="prose">
            <h2>設立の背景</h2>
            <p>岡大AIStudioは、岡山大学の学生有志が設立した非公認のAI開発サークルです。普段から仲間と出会い、意見を交わし、一緒に作れる場所を目指して立ち上げました。</p>
          </div>
          <img src="/brand/about-logo.webp" width="480" height="480" alt="青と黄色の七本の光線を描いた岡大AIStudioのロゴ" />
        </div>
      </section>

      <section className="content-section tinted">
        <div className="container split-layout">
          <div><h2>情報の民主化から、知能の民主化へ。</h2></div>
          <div className="prose">
            <p>インターネットが情報の民主化をもたらしたように、私たちはAIが知能の民主化を進めていると考えています。専門知識や経験の壁を越え、AIを活用して自分の発想を形にすることに挑戦できる環境をつくりたいと考えています。</p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container split-layout">
          <div>
            <h2>実践を通じた学び</h2>
          </div>
          <div className="prose">
            <p>関心のあるものを作ったり、基礎から学んだりしながら、自分の疑問を自分で確かめることを大切にしています。勉強会や情報交換は、制作中の課題を仲間と考える機会です。</p>
            <Link href="/learning/" className="text-arrow">学び方を見る →</Link>
          </div>
        </div>
      </section>

      <section className="content-section tinted">
        <div className="container">
          <h2>理念・目的・ビジョン</h2>
          <div className="three-grid">
            <div className="value-card">
              <h3>理念</h3>
              <p>{site.motto}</p>
            </div>
            <div className="value-card">
              <h3>目的</h3>
              <p>AIによって広がった創造の可能性を誰もが活用し、自分の発想を自由に形にできる環境をつくる。</p>
            </div>
            <div className="value-card">
              <h3>ビジョン</h3>
              <p>専門分野や経験の壁を越え、学生が日常的に気軽に集まり、交流し、自由に開発できるコミュニティを目指す。</p>
            </div>
          </div>

          <h2 className="values-heading">7つの価値観</h2>
          <ul className="three-grid values-grid" role="list">
            {values.map((value) => (
              <li className="value-card" key={value.name}>
                <h3>{value.name}</h3>
                <p>{value.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="content-section">
        <div className="container split-layout">
          <div>
            <h2>これからの活動</h2>
          </div>
          <div className="prose">
            <p>勉強会や成果発表、共同開発の機会を広げていきます。ハッカソンへの参加や他大学・企業・地域との交流、希望者への起業支援にも取り組むことを目指します。</p>
            <Link href="/activities/" className="text-arrow">活動内容と月間予定を見る <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="content-section tinted">
        <div className="container">
          <h2>団体概要</h2>
          <dl className="organization-details">
            <dt>団体名</dt><dd>{site.name}</dd>
            <dt>設立</dt><dd>2026年11月</dd>
            <dt>団体区分</dt><dd>{site.organization}</dd>
          </dl>
        </div>
      </section>
    </>
  );
}
