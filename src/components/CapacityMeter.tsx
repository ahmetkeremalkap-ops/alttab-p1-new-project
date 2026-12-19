// Kayıtlı ve check-in yapan sayısını kontenjana oranla çubuk olarak gösterir.
export function CapacityMeter({
  registered,
  checkedIn = 0,
  capacity,
  size = "small",
}: {
  registered: number;
  checkedIn?: number;
  capacity: number;
  size?: "small" | "large";
}) {
  const percent = (value: number) =>
    capacity > 0 ? Math.min(100, (value / capacity) * 100) : 0;

  return (
    <div
      className={`meter meter--${size}`}
      role="img"
      aria-label={`${capacity} kişilik kontenjanın ${registered} kişisi kayıtlı`}
    >
      <span
        className="meter__registered"
        style={{ width: `${percent(registered)}%` }}
      />
      {checkedIn > 0 && (
        <span
          className="meter__checked-in"
          style={{ width: `${percent(checkedIn)}%` }}
        />
      )}
    </div>
  );
}
