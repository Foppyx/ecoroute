interface DestinationFiltersProps {
  activities: string[];
  selectedActivity: string;
  onSelectActivity: (activity: string) => void;
}

export default function DestinationFilters({
  activities,
  selectedActivity,
  onSelectActivity,
}: DestinationFiltersProps) {
  const baseClass =
    "rounded-full border px-5 py-2 text-sm font-medium transition";
  const activeClass = "border-green-700 bg-green-700 text-white";
  const inactiveClass =
    "border-slate-300 bg-white text-slate-700 hover:border-green-600";

  return (
    <div
      className="flex flex-wrap justify-center gap-3"
      role="group"
      aria-label="Filter by activity"
    >
      <button
        type="button"
        className={`${baseClass} ${selectedActivity === "all" ? activeClass : inactiveClass}`}
        onClick={() => onSelectActivity("all")}
      >
        All
      </button>
      {activities.map((activity) => (
        <button
          key={activity}
          type="button"
          className={`${baseClass} ${selectedActivity === activity ? activeClass : inactiveClass}`}
          onClick={() => onSelectActivity(activity)}
        >
          {activity}
        </button>
      ))}
    </div>
  );
}