/**
 * AboutUsHero Component Schema
 * 
 * Define the schema once, everything else is auto-derived:
 * - TypeScript types (via z.infer)
 * - Builder.io config (auto-generated)
 * - Storybook argTypes (auto-generated)
 * - Runtime validation (built-in)
 */

import { z } from "zod";
import {
  defineComponentSchema,
  withMeta,
  SchemaValidation,
} from "@/lib/componentSchema";

/**
 * Schema definition - SINGLE SOURCE OF TRUTH
 */
export const AboutUsHeroSchema = defineComponentSchema({
  eyebrow: withMeta(z.string(), {
    description: "Small uppercase text displayed above the title",
    displayName: "Eyebrow Text",
    builderOverrides: {
      helperText: "Keep it short and concise",
    },
    storybookOverrides: {
      table: { category: "Content" },
    },
  }),

  title: withMeta(z.string(), {
    description: "Main heading text for the hero section",
    displayName: "Title",
    builderOverrides: {
      helperText: "This is the main headline users will see",
    },
    storybookOverrides: {
      table: { category: "Content" },
    },
  }),

  subtitle: withMeta(z.string(), {
    description: "Descriptive text below the title",
    displayName: "Sub Title",
    builderOverrides: {
      helperText: "Provide context and details",
      type: "longText",
    },
    storybookOverrides: {
      table: { category: "Content" },
    },
  }),

  image: withMeta(z.string().optional(), {
    description: "Dashboard/hero image URL (currently unused in UI)",
    displayName: "Hero Image",
    builderOverrides: {
      hideFromUI: true,
      type: "file",
      allowedFileTypes: ["image/png", "image/jpeg", "image/webp"],
      imageHeight: 600,
      imageWidth: 1200,
    },
    storybookOverrides: {
      table: { category: "Media" },
    },
  }),

  logoList: withMeta(
    z.array(
      z.object({
        name: withMeta(z.string(), {
          description: "Logo name for alt text (accessibility)",
          displayName: "Logo Name",
          builderOverrides: {
            helperText: "e.g., 'RICS Accreditation'",
          },
        }),
        url: withMeta(z.string(), {
          description: "Logo image URL",
          displayName: "Logo Image",
          builderOverrides: {
            type: "file",
            allowedFileTypes: ["image/svg+xml", "image/png", "image/jpeg"],
            imageHeight: 60,
            imageWidth: 200,
          },
        }),
      })
    ),
    {
      description: "Array of company/partner logos to display",
      displayName: "Logo List",
      builderOverrides: {
        helperText: "Add logos of partners, certifications, or awards",
      },
      storybookOverrides: {
        table: { category: "Media" },
      },
    }
  ),
});

/**
 * Auto-derived TypeScript type
 */
export type AboutUsHeroProps = z.infer<typeof AboutUsHeroSchema>;

/**
 * Validated default content
 */
export const DEFAULT_CONTENT: AboutUsHeroProps = SchemaValidation.createDefault(
  AboutUsHeroSchema,
  {
    eyebrow: "ABOUT HOUZECHECK",
    title: "Property surveys, made simple.",
    subtitle:
      "Since 2018, we've been building the UK's most advanced property survey platform - delivering speed, accuracy and confidence at every step.",
    image: "",
    logoList: [
      {
        name: "RICS logo",
        url: "https://cdn.builder.io/api/v1/image/assets%2F8b45d942b714482385ebbe227c2edd75%2Fc8de3ce652b743d8ad9a9e63bf6eca01",
      },
    ],
  }
);

