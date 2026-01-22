import { z } from "zod";
import {
  defineComponentSchema,
  withMeta,
} from "@/lib/componentSchema";

const TeamMemberSchema = defineComponentSchema({
  name: withMeta(z.string(), {
    description: "Team member name",
    displayName: "Name",
  }),
  title: withMeta(z.string(), {
    description: "Team member title/role",
    displayName: "Title",
  }),
  image: withMeta(z.string().optional(), {
    description: "Team member photo URL",
    displayName: "Image",
  }),
  eyebrow: withMeta(z.string().optional(), {
    description: "Label (e.g., 'Board', 'Leadership')",
    displayName: "Eyebrow",
  }),
});

const TeamTypeSchema = defineComponentSchema({
  teamName: withMeta(z.string(), {
    description: "Team category name",
    displayName: "Team Name",
  }),
  teamMembers: withMeta(z.array(TeamMemberSchema), {
    description: "Team members in this category",
    displayName: "Team Members",
    builderOverrides: {
      defaultValue: [],
    },
  }),
});

export const HouzecheckExpertsSchema = defineComponentSchema({
  eyebrow: withMeta(z.string().optional(), {
    description: "Small label text above the title",
    displayName: "Eyebrow",
  }),
  title: withMeta(z.string().optional(), {
    description: "Section title",
    displayName: "Title",
  }),
  teamTypes: withMeta(z.array(TeamTypeSchema), {
    description: "Team categories with members",
    displayName: "Team Types",
    builderOverrides: {
      defaultValue: [],
    },
  }),
});

export type HouzecheckExpertsProps = z.infer<typeof HouzecheckExpertsSchema>;
export type TeamType = z.infer<typeof TeamTypeSchema>;
export type TeamMember = z.infer<typeof TeamMemberSchema>;
