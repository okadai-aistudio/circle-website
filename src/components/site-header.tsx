import Link from "next/link";
import SiteIcon from "@/components/site-icon";
import { site } from "@/data/site";

const navigation = [
  { href: "/about/", label: "私たちについて" },
  { href: "/activities/", label: "活動内容・予定" },
  { href: "/events/", label: "イベント" },
  { href: "/projects/", label: "プロジェクト" },
  { href: "/showcase/", label: "制作物" },
  { href: "/join/", label: "参加案内" },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <Link className="logo" href="/" aria-label={`${site.name} ホーム`}>
          <img src="/brand/logo-96.png" width="40" height="40" alt="" />
          <span>岡大<span className="logo-blue">AI</span>Studio</span>
        </Link>
        <nav className="main-nav" aria-label="メインナビゲーション">
          {navigation.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <details className="mobile-menu">
          <summary><SiteIcon name="menu" size={19} /> メニュー</summary>
          <nav className="mobile-nav" aria-label="メインナビゲーション">
            {navigation.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
          </nav>
        </details>
      </div>
    </header>
  );
}
