import Image from "next/image";
import { MapPin, Clock } from "lucide-react";
import { getStrapiMedia } from "@/lib/strapi";
import { formatDateTime } from "@/lib/utils";
import type { EventItem } from "@/lib/types";

export function EventCard({ event }: { event: EventItem }) {
  const cover = getStrapiMedia(event.cover);
  const start = new Date(event.startDate);
  const day = start.getDate();
  const month = start.toLocaleString("en-GB", { month: "short" });

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-md">
      <div className="relative h-40 bg-brand-50">
        {cover ? (
          <Image
            src={cover}
            alt={event.cover?.alternativeText || event.title}
            fill
            className="object-cover"
          />
        ) : (
          <div className="h-full w-full bg-linear-to-br from-brand-500 to-brand-700" />
        )}
        <div className="absolute left-4 top-4 grid h-14 w-14 place-items-center rounded-xl bg-white text-center shadow">
          <div>
            <div className="text-lg font-bold leading-none text-brand-700">{day}</div>
            <div className="text-xs font-medium uppercase text-slate-500">{month}</div>
          </div>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-slate-900">{event.title}</h3>
        <div className="mt-3 space-y-1.5 text-sm text-slate-500">
          <p className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-brand-500" />
            {formatDateTime(event.startDate)}
          </p>
          {event.location && (
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-brand-500" />
              {event.location}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
