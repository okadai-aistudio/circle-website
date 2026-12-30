import { activityLocation, site } from "@/data/site";

export default function ActivityVenue() {
  return (
    <div className="venue-details">
      <p>全曜日の基本の活動場所は<strong>{activityLocation.main}</strong>です。施設の利用条件・定員に従って活動します。</p>
      <p>{activityLocation.fallback}</p>
      <p>当日の詳しい居場所は、<a href={site.x} target="_blank" rel="noopener noreferrer">公式X</a>・<a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>のDMでお問い合わせください。場所や日時の変更・中止は公式Xでお知らせします。</p>
    </div>
  );
}
