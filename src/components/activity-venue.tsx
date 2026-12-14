import { activityLocation, site } from "@/data/site";

export default function ActivityVenue() {
  return (
    <div className="venue-details">
      <p>施設の利用条件・定員に従い、共用スペースで活動します。</p>
      <dl>
        {activityLocation.venues.map(({ day, place }) => (
          <div key={day}><dt>{day}</dt><dd>{place}</dd></div>
        ))}
      </dl>
      <p>当日の詳しい居場所は、<a href={site.x} target="_blank" rel="noopener noreferrer">公式X</a>・<a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>のDMなどでお気軽にお問い合わせください。混雑などによる活動場所の変更は、公式Xでお知らせします。</p>
    </div>
  );
}
