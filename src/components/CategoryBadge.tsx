const styles: Record<string, string> = {
  general: "bg-slate-100 text-slate-700",
  exam: "bg-amber-100 text-amber-800",
  event: "bg-brand-100 text-brand-800",
  holiday: "bg-sky-100 text-sky-800",
  admission: "bg-violet-100 text-violet-800",
  result: "bg-rose-100 text-rose-800",
  syllabus: "bg-brand-100 text-brand-800",
  form: "bg-sky-100 text-sky-800",
  newsletter: "bg-amber-100 text-amber-800",
  calendar: "bg-violet-100 text-violet-800",
  other: "bg-slate-100 text-slate-700",
};

export function CategoryBadge({ category }: { category: string }) {
  const cls = styles[category] || styles.general;
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${cls}`}
    >
      {category}
    </span>
  );
}
