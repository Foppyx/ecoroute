interface BenefitsCardProps {
  title: string;
  description: string;
  emoji: string;
}

export default function BenefitsCard({
  title,
  description,
  emoji,
}: BenefitsCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-2xl">
        {emoji}
      </div>
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{description}</p>
    </div>
  );
}