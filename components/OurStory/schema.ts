import { z } from "zod";
import {
  defineComponentSchema,
  withMeta,
} from "@/lib/componentSchema";

const StoryCardSchema = defineComponentSchema({
  title: withMeta(z.string(), {
    description: "Card title",
    displayName: "Title",
  }),
  description: withMeta(z.string(), {
    description: "Card description",
    displayName: "Description",
  }),
  image: withMeta(z.string(), {
    description: "Card image URL",
    displayName: "Image",
  }),
});

export const OurStorySchema = defineComponentSchema({
  eyebrow: withMeta(z.string().optional(), {
    description: "Small label text above the title",
    displayName: "Eyebrow",
  }),
  title: withMeta(z.string().optional(), {
    description: "Section title",
    displayName: "Title",
  }),
  cards: withMeta(z.array(StoryCardSchema), {
    description: "Story cards",
    displayName: "Cards",
    builderOverrides: {
      defaultValue: [],
    },
  }),
});

export type OurStoryProps = z.infer<typeof OurStorySchema>;
export type StoryCard = z.infer<typeof StoryCardSchema>;
