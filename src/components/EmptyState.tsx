import { Inbox } from "lucide-react";

export function EmptyState({
  title = "Nothing here yet",
  message = "Content will appear here once it is added in the admin panel.",
}: {
  title?: string;
  message?: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
      <Inbox className="mx-auto h-10 w-10 text-slate-400" aria-hidden />
      <h3 className="mt-4 text-lg font-semibold text-slate-700">{title}</h3>
      <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">{message}</p>
    </div>
  );
}
