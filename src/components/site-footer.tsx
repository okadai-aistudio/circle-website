import Link from "next/link";
import SiteIcon, { type SiteIconName } from "@/components/site-icon";
import { scheduleHref, site } from "@/data/site";

const socials: { label: string; href: string; icon: SiteIconName }[] = [
  { label: "X", href: site.x, icon: "x" },
  { label: "Instagram", href: site.instagram, icon: "instagram" },
  { label: "GitHub", href: site.github, icon: "github" },
  { label: "note", href: site.note, icon: "note" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-layout">
        <div className="footer-intro">
          <Link href="/" className="footer-logo">{site.name}</Link>
          <p>{site.tagline}</p>
          <nav className="social-links" aria-label="岡大AIStudio公式SNS">
            {socials.map(({ label, href, icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`岡大AIStudio公式${label}（新しいタブ）`}><SiteIcon name={icon} /></a>
            ))}
          </nav>
        </div>
        <nav className="footer-links" aria-label="サイト案内">
          <Link href="/about/">私たちについて</Link>
          <Link href={scheduleHref}>月間活動予定</Link>
          <Link href="/events/">イベント</Link>
          <Link href="/projects/">プロジェクト</Link>
          <Link href="/learning/">学習</Link>
          <Link href="/showcase/">制作物</Link>
          <Link href="/join/">参加案内</Link>
        </nav>
        <div className="footer-contact">
          <p><Link href="/join/#questions">学生の方の質問・当日の連絡先</Link></p>
          <p>場所・日時の変更や中止は<a href={site.x} target="_blank" rel="noopener noreferrer">公式X</a>でお知らせします。</p>
          <p>大学関係者・企業・外部団体の方からのご連絡</p>
          <p className="footer-email">{site.externalContact}</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>{site.organization}</span>
        <span>© {new Date().getFullYear()} {site.name}</span>
      </div>
    </footer>
  );
}
