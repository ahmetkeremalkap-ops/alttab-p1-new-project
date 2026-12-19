// Etkinliğin tarih ve doluluk durumunu kısa etiketlerle gösterir.
import { todayDate } from "@/lib/format";

const FEW_SEATS_LEFT = 3;

export function EventBadges({
  date,
  registered,
  capacity,
}: {
  date: string;
  registered: number;
  capacity: number;
}) {
  const today = todayDate();
  const left = capacity - registered;
  const badges: { text: string; tone: string }[] = [];

  if (date < today) badges.push({ text: "Geçti", tone: "past" });
  else if (date === today) badges.push({ text: "Bugün", tone: "today" });

  if (date >= today) {
    if (left <= 0) badges.push({ text: "Dolu", tone: "full" });
    else if (left <= FEW_SEATS_LEFT)
      badges.push({ text: `Son ${left} yer`, tone: "few" });
  }

  if (badges.length === 0) return null;

  return (
    <span className="badges">
      {badges.map((badge) => (
        <span key={badge.text} className={`badge badge--${badge.tone}`}>
          {badge.text}
        </span>
      ))}
    </span>
  );
}
