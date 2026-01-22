import { z } from "zod"
import {
  defineComponentSchema,
  withMeta,
  SchemaValidation,
} from "@/lib/componentSchema"
import { ICON_NAMES } from "./icons"

/**
 * Zod schema for IconComponent props
 * Defines all configurable properties with metadata for Builder.io and Storybook
 */
export const IconComponentSchema = defineComponentSchema({
  name: withMeta(z.enum(ICON_NAMES).optional(), {
    description:
      "Name of the icon from the predefined list of available icons.",
    displayName: "Icon Name",
    builderOverrides: {
      type: "text",
      defaultValue: "MdArrowForward",
      helperText:
        "Select an icon from the predefined list of available icons.",
      required: false,
      options: ICON_NAMES.map((name) => ({
        value: name,
        label: name,
      })),
    },
    storybookOverrides: {
      table: { category: "Icon" },
      control: { type: "select" },
      options: ICON_NAMES,
    },
  }),
  className: withMeta(z.string().optional(), {
    description:
      "CSS classes for styling (Tailwind utilities). Use size-* classes for sizing.",
    displayName: "CSS Classes",
    builderOverrides: {
      type: "text",
      defaultValue: "size-5",
      helperText: "Example: 'size-6 text-blue-500' or 'w-8 h-8'",
    },
    storybookOverrides: {
      table: { category: "Style" },
      control: { type: "text" },
    },
  }),
  size: withMeta(z.number().optional(), {
    description: "Icon size in pixels (alternative to className sizing)",
    displayName: "Size (px)",
    builderOverrides: {
      type: "number",
      helperText: "Size in pixels. Leave empty to use className instead.",
    },
    storybookOverrides: {
      table: { category: "Style" },
      control: { type: "number", min: 12, max: 128, step: 4 },
    },
  }),
  color: withMeta(z.string().optional(), {
    description: "Icon color (CSS color value or 'currentColor')",
    displayName: "Color",
    builderOverrides: {
      type: "color",
      helperText: "Leave empty to inherit text color",
    },
    storybookOverrides: {
      table: { category: "Style" },
      control: { type: "color" },
    },
  }),
  strokeWidth: withMeta(z.number().optional(), {
    description: "Stroke width of the icon",
    displayName: "Stroke Width",
    builderOverrides: {
      type: "number",
      defaultValue: 0,
      helperText: "Thickness of icon lines. Range: 1 (thin) to 4 (bold)",
    },
    storybookOverrides: {
      table: { category: "Style" },
      control: { type: "range", min: 0.5, max: 4, step: 0.5 },
    },
  }),
  fallback: withMeta(z.union([z.string(), z.any()]).optional(), {
    description:
      "Custom SVG elements, or SVG string (e.g., '<svg>...</svg>')",
    displayName: "Custom Icon",
    builderOverrides: {
      type: "longText",
      helperText:
        "SVG elements, or SVG string",
    },
    storybookOverrides: {
      table: { category: "Behavior" },
      control: { type: "text" },
    },
  }),
  "aria-label": withMeta(z.string().optional(), {
    description: "Accessibility label for the icon",
    displayName: "Aria Label",
    builderOverrides: {
      type: "text",
      helperText: "Accessibility label for screen readers",
    },
    storybookOverrides: {
      table: { category: "Accessibility" },
      control: { type: "text" },
    },
  }),
})

/**
 * Type inferred from the schema
 */
export type IconComponentSchemaType = z.infer<typeof IconComponentSchema>

/**
 * Default content for IconComponent
 */
export const DEFAULT_ICON_CONTENT: IconComponentSchemaType =
  SchemaValidation.createDefault(IconComponentSchema, {
    name: "MdArrowForward",
    className: "size-5",
  })

/**
 * Export icon names for documentation and tooling
 */
export { ICON_NAMES }
