import qs from "qs";
import type { StrapiMedia, StrapiResponse } from "./types";

export const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";

// Server-side fetches run in Node, where `localhost` can resolve to IPv6 (::1)
// first. Strapi binds to IPv4 (0.0.0.0), so those attempts get ECONNREFUSED
// ("fetch failed") on Windows. Prefer the IPv4 loopback for server requests.
const SERVER_STRAPI_URL = STRAPI_URL.replace("//localhost", "//127.0.0.1");

// How often (in seconds) fetched content is revalidated (ISR).
const DEFAULT_REVALIDATE = 60;

export function getStrapiURL(path = ""): string {
  return `${STRAPI_URL}${path}`;
}

/** Turns a Strapi media object into an absolute URL, or null if missing. */
export function getStrapiMedia(media?: StrapiMedia | null): string | null {
  const url = media?.url;
  if (!url) return null;
  if (url.startsWith("http")) return url;
  return `${STRAPI_URL}${url}`;
}

type QueryParams = Record<string, unknown>;

interface FetchOptions {
  params?: QueryParams;
  revalidate?: number;
}

/**
 * Fetches from the Strapi REST API. `path` starts with a slash and excludes
 * the `/api` prefix (e.g. "/notices"). Returns the parsed JSON body.
 */
export async function fetchAPI<T>(
  path: string,
  { params = {}, revalidate = DEFAULT_REVALIDATE }: FetchOptions = {}
): Promise<StrapiResponse<T>> {
  const query = qs.stringify(params, { encodeValuesOnly: true });
  const url = `${SERVER_STRAPI_URL}/api${path}${query ? `?${query}` : ""}`;

  // Dev: always fetch fresh content so Strapi edits appear immediately.
  // Prod: ISR cache — content updates within `revalidate` seconds.
  const res = await fetch(
    url,
    process.env.NODE_ENV === "development"
      ? { cache: "no-store" }
      : { next: { revalidate } }
  );

  if (!res.ok) {
    throw new Error(`Strapi request failed (${res.status}): ${url}`);
  }

  return res.json() as Promise<T extends unknown ? StrapiResponse<T> : never>;
}

/**
 * Safe variant that returns a fallback instead of throwing. Useful so a single
 * missing/empty content type never breaks the whole page during development.
 */
export async function fetchAPISafe<T>(
  path: string,
  fallback: T,
  options: FetchOptions = {}
): Promise<T> {
  try {
    const res = await fetchAPI<T>(path, options);
    return (res?.data ?? fallback) as T;
  } catch (error) {
    console.error(`[strapi] ${path} failed:`, (error as Error).message);
    return fallback;
  }
}

/** Submits data to a Strapi collection (used by public forms). */
export async function submitToStrapi(
  path: string,
  data: Record<string, unknown>
): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch(getStrapiURL(`/api${path}`), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data }),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      return {
        ok: false,
        error: body?.error?.message || `Request failed (${res.status})`,
      };
    }
    return { ok: true };
  } catch (error) {
    return { ok: false, error: (error as Error).message };
  }
}
