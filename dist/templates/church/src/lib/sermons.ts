// The publish rule (sermon package rule 1): a sermon reaches a page only when its status is
// reviewed or published and nothing in it is still marked as generated. Pages get sermons from
// publishedSermons() and never call getCollection("sermons") themselves.
import { type CollectionEntry, getCollection } from "astro:content";

export type Sermon = CollectionEntry<"sermons">;

const ID = /^\d{4}-\d{2}-\d{2}-[a-z0-9-]{1,60}$/;

async function load(): Promise<Sermon[]> {
  const all = await getCollection("sermons");
  for (const e of all) {
    if (!ID.test(e.id)) {
      throw new Error(`sermon folder ${e.id} must be DATE-slug (docs: README "Your sermons")`);
    }
  }
  const keep: Sermon[] = [];
  for (const e of all) {
    if (e.data.status === "draft") console.log(`[sermons] skipped ${e.id}: status draft`);
    else if (e.data.generated.length) {
      console.log(`[sermons] skipped ${e.id}: generated ${e.data.generated.join(", ")}`);
    } else keep.push(e);
  }
  return keep.sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime() || b.id.localeCompare(a.id),
  );
}

// A build renders many pages; loading once keeps each "skipped" line to one print per build.
// The dev server loads every time so new or edited packages show up without a restart.
let cached: Promise<Sermon[]> | undefined;

export function publishedSermons(): Promise<Sermon[]> {
  if (import.meta.env.DEV) return load();
  cached ??= load();
  return cached;
}

// Front matter dates are calendar dates, so format them in UTC to avoid showing the day before.
export function formatDate(date: Date, language = "en"): string {
  const options: Intl.DateTimeFormatOptions = { dateStyle: "long", timeZone: "UTC" };
  try {
    return date.toLocaleDateString(language, options);
  } catch {
    return date.toLocaleDateString("en", options);
  }
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
