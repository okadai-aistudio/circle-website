import Link from "next/link";
import { scheduleHref, site } from "@/data/site";

export default function ProjectContact() {
  return (
    <div className="prose">
      <p>公式SNSのDM、または活動開催中の会場でご相談ください。当日の詳しい居場所はDMなどで確認できます。混雑などによる場所の変更は公式Xで告知します。会場では施設の利用条件・定員に従ってご参加ください。</p>
      <div className="join-socials">
        <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagramで相談する ↗</a>
        <a href={site.x} target="_blank" rel="noopener noreferrer">Xで相談する ↗</a>
        <Link href={scheduleHref}>活動予定を見る →</Link>
      </div>
    </div>
  );
}
