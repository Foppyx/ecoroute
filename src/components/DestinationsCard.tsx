interface DestinationsCardProps {
  name: string;
  country: string;
  activity: string;
  price: number;
  emoji: string;
  description: string;
  onSelect: () => void;
}

export default function DestinationsCard({
  name,
  country,
  activity,
  price,
  emoji,
  description,
  onSelect,
}: DestinationsCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="w-full rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:border-green-600 hover:shadow-md"
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-2xl">
        {emoji}
      </div>
      <div className="flex items-baseline gap-2">
        <h3 className="text-lg font-semibold text-slate-900">{name}</h3>
        <p className="mt-2 text-sm text-slate-600">({country})</p>
      </div>
      <p className="mt-2 text-sm text-slate-600">{description}</p>
      <p className="mt-2 text-sm font-semibold text-slate-900">{activity}</p>
      <p className="mt-2 text-sm font-semibold text-green-900">${price}</p>
    </button>
  );
}