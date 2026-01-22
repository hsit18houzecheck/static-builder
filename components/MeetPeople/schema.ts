import { z } from "zod";
import {
  defineComponentSchema,
  withMeta,
} from "@/lib/componentSchema";

export const MeetPeopleSchema = defineComponentSchema({
  eyebrow: withMeta(z.string(), {
    description: "Small label text above the title",
    displayName: "Eyebrow",
  }),
  title: withMeta(z.string(), {
    description: "Section title",
    displayName: "Title",
  }),
  subTitle: withMeta(z.string(), {
    description: "Subtitle text",
    displayName: "Subtitle",
  }),
  photo: withMeta(z.string(), {
    description: "Profile photo URL",
    displayName: "Photo",
  }),
  paragraph: withMeta(z.string(), {
    description: "Letter content (HTML string)",
    displayName: "Paragraph",
    builderOverrides: {
      helperText: "Can include HTML tags for formatting",
    },
  }),
  signature: withMeta(z.string(), {
    description: "Signature image URL",
    displayName: "Signature",
  }),
  name: withMeta(z.string(), {
    description: "Name to display",
    displayName: "Name",
  }),
});

export type MeetPeopleProps = z.infer<typeof MeetPeopleSchema>;
