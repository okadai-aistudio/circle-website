import Link from "next/link";
import { scheduleHref, site } from "@/data/site";

export default function ProjectContact() {
  return (
    <div className="prose">
      <p>公式SNSのDM、または活動開催中の会場でご相談ください。来場前に<Link href="/join/#how-to-join">参加までの流れ</Link>をご確認ください。</p>
      <div className="join-socials">
        <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagramで相談する ↗</a>
        <a href={site.x} target="_blank" rel="noopener noreferrer">Xで相談する ↗</a>
        <Link href={scheduleHref}>活動予定を見る →</Link>
      </div>
    </div>
  );
}
