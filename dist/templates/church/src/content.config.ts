// Sermon packages (see README, "Your sermons"). Each folder in src/content/sermons/ is one package
// named DATE-slug, and the folder name is the entry id. Only the top-level sermon.md and
// discussion.md are read; translations/ is ignored in this version.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const base = "./src/content/sermons";
const generateId = ({ entry }: { entry: string }) => entry.split("/")[0] ?? entry;

const sermons = defineCollection({
  loader: glob({ pattern: "*/sermon.md", base, generateId }),
  schema: z
    .object({
      spec: z.string().regex(/^sermon-package\/0\./),
      title: z.string().min(1),
      date: z.coerce.date(),
      speaker: z.string().min(1),
      series: z.string().optional(),
      scripture: z.array(z.string().min(1)).min(1),
      bible_version: z.string().min(1),
      language: z.string().min(2),
      media: z
        .object({
          video_url: z.url().optional(),
          audio_url: z.url().optional(),
          duration_seconds: z.number().int().positive().optional(),
        })
        .default({}),
      church: z.object({ name: z.string(), studytheword_slug: z.string().optional() }).optional(),
      status: z.enum(["draft", "reviewed", "published"]),
      reviewed_by: z.string().nullable(),
      reviewed_at: z.coerce.date().nullable(),
      generated: z.array(z.string()),
    })
    .refine((d) => d.status === "draft" || Boolean(d.reviewed_by && d.reviewed_at), {
      message: "reviewed_by and reviewed_at are required once reviewed",
    }),
});

const discussions = defineCollection({
  loader: glob({ pattern: "*/discussion.md", base, generateId }),
});

export const collections = { sermons, discussions };
