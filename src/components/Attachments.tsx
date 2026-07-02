import { Download as DownloadIcon, FileText } from "lucide-react";
import { getStrapiMedia } from "@/lib/strapi";
import { formatFileSize } from "@/lib/utils";
import type { StrapiMedia } from "@/lib/types";

export function Attachments({ files }: { files?: StrapiMedia[] }) {
  if (!files || files.length === 0) return null;
  return (
    <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5">
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
        Attachments
      </h3>
      <ul className="space-y-2">
        {files.map((f) => {
          const url = getStrapiMedia(f);
          if (!url) return null;
          return (
            <li key={f.id}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-lg bg-white p-3 text-sm transition-colors hover:bg-brand-50"
              >
                <FileText className="h-5 w-5 shrink-0 text-brand-600" />
                <span className="flex-1 font-medium text-slate-700">
                  {f.name}
                </span>
                <span className="text-xs text-slate-400">
                  {formatFileSize(f.size)}
                </span>
                <DownloadIcon className="h-4 w-4 text-slate-400" />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
