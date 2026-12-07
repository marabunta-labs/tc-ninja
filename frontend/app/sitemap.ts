import type { MetadataRoute } from "next";

const BASE = "https://tc-ninja.vercel.app";
const LAST_MODIFIED = new Date("2026-11-30");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, lastModified: LAST_MODIFIED },
    { url: `${BASE}/privacy`, lastModified: LAST_MODIFIED },
  ];
}
