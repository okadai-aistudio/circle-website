import Link from "next/link";
import { scheduleHref } from "@/data/site";

const questions = [
  {
    question: "プログラミング未経験でも参加できますか？",
    answer: "初めての方も歓迎です。見学や相談から始めたり、興味のあるものを作りながら学んだりできます。",
    link: { href: "/learning/", label: "学習ページを見る" },
    featured: true,
  },
  {
    question: "文系でも参加できますか？",
    answer: "文理や学部を問わず参加できます。企画、デザイン、広報など、興味のあることから関われます。",
  },
  {
    question: "毎回参加する必要はありますか？",
    answer: "都合の合う回に参加できます。活動時間中の途中参加・途中退出も可能です。",
    link: { href: scheduleHref, label: "活動予定を見る" },
    featured: true,
  },
  {
    question: "初参加は何をすればよいですか？",
    answer: "活動予定で日時と会場を確認し、開催時間中にお越しください。見学や相談から参加できます。",
    link: { href: "/join/#how-to-join", label: "参加までの流れを見る" },
    featured: true,
  },
  {
    question: "作りたいものが決まっていなくても大丈夫ですか？",
    answer: "見学しながら関心のあることを見つけたり、活動中に仲間とアイデアを考えたりできます。",
    link: { href: "/join/#first-visit", label: "初めて参加する方への案内を見る" },
  },
  {
    question: "学習や作品の公開は必須ですか？",
    answer: "学習やプロジェクトへの参加、作品の公開はそれぞれ希望に応じて選べます。サイトで作品を紹介するときは、制作者の同意を確認します。",
    link: { href: "/showcase/", label: "公開された制作物を見る" },
  },
  {
    question: "ハッカソンに興味があるだけでも相談できますか？",
    answer: "興味がある段階でも、公式X・InstagramのDMや活動中に相談できます。イベントごとの参加条件や申込みは、主催者の案内をご確認ください。",
    link: { href: "/events/", label: "イベントを見る" },
  },
];

export default function ParticipationFaq({ preview = false }: { preview?: boolean }) {
  const items = preview ? questions.filter(({ featured }) => featured) : questions;

  return (
    <div className="faq-list">
      {items.map(({ question, answer, link }) => (
        <details className="faq-item" key={question}>
          <summary>{question}</summary>
          <div className="faq-answer">
            <p>{answer}</p>
            {link && <Link className="text-arrow" href={link.href}>{link.label} →</Link>}
          </div>
        </details>
      ))}
    </div>
  );
}
