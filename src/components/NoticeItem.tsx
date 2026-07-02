import Link from "next/link";
import { Pin, Paperclip, ChevronRight } from "lucide-react";
import { CategoryBadge } from "./CategoryBadge";
import { formatDate } from "@/lib/utils";
import type { Notice } from "@/lib/types";

export function NoticeItem({ notice }: { notice: Notice }) {
  const attachmentCount = notice.attachments?.length ?? 0;
  return (
    <Link
      href={`/notices/${notice.slug}`}
      className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-brand-300 hover:shadow-sm"
    >
      <div className="flex-1">
        <div className="mb-1.5 flex flex-wrap items-center gap-2">
          {notice.isPinned && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent-600">
              <Pin className="h-3.5 w-3.5" /> Pinned
            </span>
          )}
          <CategoryBadge category={notice.category} />
          <span className="text-xs text-slate-400">
            {formatDate(notice.publishDate)}
          </span>
          {attachmentCount > 0 && (
            <span className="inline-flex items-center gap-1 text-xs text-slate-400">
              <Paperclip className="h-3.5 w-3.5" /> {attachmentCount}
            </span>
          )}
        </div>
        <h3 className="font-semibold text-slate-900 group-hover:text-brand-700">
          {notice.title}
        </h3>
      </div>
      <ChevronRight className="h-5 w-5 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-500" />
    </Link>
  );
}
