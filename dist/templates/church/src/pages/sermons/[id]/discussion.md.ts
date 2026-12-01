// Builds /sermons/ID/discussion.md, the raw discussion guide, for small groups to download.

import { getEntry } from "astro:content";
import type { APIRoute, GetStaticPaths } from "astro";
import { publishedSermons } from "../../../lib/sermons";

export const getStaticPaths = (async () => {
  const paths = [];
  for (const sermon of await publishedSermons()) {
    const guide = await getEntry("discussions", sermon.id);
    if (guide?.body === undefined) continue;
    paths.push({ params: { id: sermon.id }, props: { body: guide.body } });
  }
  return paths;
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(String(props.body), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
