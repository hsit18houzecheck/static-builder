import { z } from "zod"
import {
  defineComponentSchema,
  withMeta,
  SchemaValidation,
} from "@/lib/componentSchema"
import type { TypographyProps } from "./types"

/**
 * Zod schema for Typography component props
 * Defines all configurable properties with metadata for Builder.io and Storybook
 */
export const TypographySchema = defineComponentSchema({
  variant: withMeta(
    z.enum([
      // Headers
      "overline",
      "display",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      // Subheaders
      "s1",
      // Paragraphs
      "p",
      "caption",
      "link",
      "tag",
      "inputLabel",
      "inputText",
      "helperText",
      // Legacy
      "blockquote",
      "code",
    ]).optional(),
    {
      description: "The visual style variant from Houzecheck Design System",
      displayName: "Typography Variant",
      builderOverrides: {
        type: "text",
        enum: [
          // Headers
          { label: "Overline (10px, Bold, Uppercase)", value: "overline" },
          { label: "Display (80px, Semibold)", value: "display" },
          { label: "H1 - Heading 1 (56px, Medium)", value: "h1" },
          { label: "H2 - Heading 2 (40px, Medium)", value: "h2" },
          { label: "H3 - Heading 3 (32px, Medium)", value: "h3" },
          { label: "H4 - Heading 4 (24px, Medium)", value: "h4" },
          { label: "H5 - Heading 5 (20px, Medium)", value: "h5" },
          // Subheaders
          { label: "S1 - Subheader 1 (18px, Medium)", value: "s1" },
          // Paragraphs
          { label: "Paragraph (16px, Regular)", value: "p" },
          { label: "Caption (12px, Medium)", value: "caption" },
          { label: "Link (16px, Regular, Underlined)", value: "link" },
          // Interactions
          { label: "Tag Label (12px, SemiBold, Uppercase)", value: "tag" },
          { label: "Input Label (14px, SemiBold)", value: "inputLabel" },
          { label: "Input Text (16px, Medium)", value: "inputText" },
          { label: "Helper Text (14px, Medium)", value: "helperText" },
          // Legacy
          { label: "Blockquote", value: "blockquote" },
          { label: "Inline Code", value: "code" },
        ],
        defaultValue: "p",
        helperText: "Select a typography style from the Houzecheck Design System",
      },
      storybookOverrides: {
        table: { category: "Design System" },
        control: { type: "select" },
      },
    }
  ),
  children: withMeta(z.string(), {
    description: "The text content to display",
    displayName: "Text Content",
    builderOverrides: {
      type: "longText",
      defaultValue: "Your text here",
    },
    storybookOverrides: {
      table: { category: "Content" },
      control: { type: "text" },
    },
  }),
  className: withMeta(z.string().optional(), {
    description: "Additional CSS classes to apply (Tailwind utilities)",
    displayName: "Custom Classes",
    builderOverrides: {
      type: "text",
      helperText: "e.g., 'text-blue-600 underline'",
    },
    storybookOverrides: {
      table: { category: "Style" },
      control: { type: "text" },
    },
  }),
})

/**
 * Default content for Typography component
 */
export const DEFAULT_TYPOGRAPHY_CONTENT: TypographyProps = SchemaValidation.createDefault(
  TypographySchema,
  {
    variant: "p",
    children: "This is a paragraph of text using the Typography component.",
  }
)
