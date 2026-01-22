import { z } from "zod";
import {
  defineComponentSchema,
  withMeta,
} from "@/lib/componentSchema";

const MarqueeCardSchema = defineComponentSchema({
  eyebrow: withMeta(z.string().optional(), {
    description: "Small label text above the title",
    displayName: "Eyebrow",
  }),
  title: withMeta(z.string().optional(), {
    description: "Card title",
    displayName: "Title",
  }),
  description: withMeta(z.string().optional(), {
    description: "Card description text",
    displayName: "Description",
  }),
  backgroundColor: withMeta(z.string().optional(), {
    description: "Background color (hex code)",
    displayName: "Background Color",
    builderOverrides: {
      helperText: "e.g., #FDEECA",
    },
  }),
  backgroundImage: withMeta(z.string().optional(), {
    description: "Background image URL",
    displayName: "Background Image",
  }),
  videoFile: withMeta(z.string().optional(), {
    description: "Video file URL for animation",
    displayName: "Video File",
  }),
});

export const AboutUsMarqueeSchema = defineComponentSchema({
  row1Cards: withMeta(z.array(MarqueeCardSchema), {
    description: "Cards for the first row (scrolls right)",
    displayName: "Row 1 Cards",
    builderOverrides: {
      defaultValue: [],
    },
  }),
  row2Cards: withMeta(z.array(MarqueeCardSchema), {
    description: "Cards for the second row (scrolls left)",
    displayName: "Row 2 Cards",
    builderOverrides: {
      defaultValue: [],
    },
  }),
});

export type AboutUsMarqueeProps = z.infer<typeof AboutUsMarqueeSchema>;
export type MarqueeCard = z.infer<typeof MarqueeCardSchema>;
