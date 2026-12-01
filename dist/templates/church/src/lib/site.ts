// Reads site.config.json and checks every value at build time, so a typo fails the build with the
// name of the field instead of producing a broken page.
import raw from "../../site.config.json";

export interface SiteConfig {
  church_name: string;
  service_times: string[];
  address: string;
  give_url: string;
  studytheword_slug: string | null;
}

const SLUG = /^[a-z0-9-]{1,60}$/;

function fail(field: string, rule: string): never {
  throw new Error(`site.config.json: "${field}" ${rule}`);
}

function text(config: Record<string, unknown>, field: string): string {
  const value = config[field];
  if (typeof value !== "string" || value.trim() === "") fail(field, "must be a non-empty string");
  return value;
}

function check(input: unknown): SiteConfig {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    throw new Error("site.config.json must hold one JSON object");
  }
  const config = input as Record<string, unknown>;

  const times = config.service_times;
  if (!Array.isArray(times) || !times.every((t) => typeof t === "string" && t.trim() !== "")) {
    fail("service_times", "must be a list of non-empty strings");
  }

  const giveUrl = text(config, "give_url");
  let parsed: URL | undefined;
  try {
    parsed = new URL(giveUrl);
  } catch {
    parsed = undefined;
  }
  if (parsed?.protocol !== "https:") fail("give_url", "must be an https:// URL");

  const slug = config.studytheword_slug;
  if (slug !== undefined && slug !== null && (typeof slug !== "string" || !SLUG.test(slug))) {
    fail("studytheword_slug", "must be null or 1 to 60 characters of a-z, 0-9 and -");
  }

  return {
    church_name: text(config, "church_name"),
    service_times: times as string[],
    address: text(config, "address"),
    give_url: giveUrl,
    studytheword_slug: typeof slug === "string" ? slug : null,
  };
}

export const site: SiteConfig = check(raw);
