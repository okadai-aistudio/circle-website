import Link from "next/link";
import { scheduleHref, site } from "@/data/site";

export default function ProjectContact() {
  return (
    <div className="prose">
      <p>公式SNSのDM、または活動開催中の会場でご相談ください。参加前に活動予定と公式Xの変更・中止案内を確認し、施設の利用条件・定員に従ってお越しください。</p>
      <div className="join-socials">
        <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagramで相談する ↗</a>
        <a href={site.x} target="_blank" rel="noopener noreferrer">Xで相談する ↗</a>
        <Link href={scheduleHref}>活動予定を見る →</Link>
      </div>
    </div>
  );
}
