import { z } from "zod"
import {
  defineComponentSchema,
  withMeta,
  SchemaValidation,
} from "@/lib/componentSchema"
import { DEFAULT_BUTTON_CONTENT } from "./constants"
import { IconComponentSchema } from "@/components/IconComponent/schema"

export type ButtonVariant = "primary" | "secondary" | "ghost";

/**
 * Zod schema for CustomButton component props
 * Defines all configurable properties with metadata for Builder.io and Storybook
 */
export const CustomButtonSchema = defineComponentSchema({
  label: withMeta(z.string().optional(), {
    description: "The button text label",
    displayName: "Button Label",
    builderOverrides: {
      type: "text",
      defaultValue: "Button Label",
    },
    storybookOverrides: {
      table: { category: "Content" },
      control: { type: "text" },
    },
  }),
  variant: withMeta(z.enum(["primary", "secondary", "ghost"]).optional(), {
    description: "Button visual style variant from Houzecheck Design System",
    displayName: "Button Variant",
    builderOverrides: {
      type: "text",
      enum: [
        {
          label: "Primary - Yellow background (Main CTA)",
          value: "primary",
        },
        {
          label: "Secondary - Dark background with yellow text (Alternative CTA)",
          value: "secondary",
        },
        {
          label: "Ghost - Transparent background (Tertiary action)",
          value: "ghost",
        },
      ],
      defaultValue: "primary",
    },
    storybookOverrides: {
      table: { category: "Style" },
      control: { type: "select" },
    },
  }),
  showLabel: withMeta(z.boolean().optional(), {
    description: "Whether to show the label text",
    displayName: "Show Label",
    builderOverrides: {
      type: "boolean",
      defaultValue: true,
    },
    storybookOverrides: {
      table: { category: "Visibility" },
      control: { type: "boolean" },
    },
  }),
  leadingIcon: withMeta(IconComponentSchema.optional(), {
    description: "Leading icon configuration object containing all IconComponent props. Icon appears before the button content.",
    displayName: "Leading Icon",
    builderOverrides: {
      type: "object",
      helperText: "Configure the leading icon with name, styling, and other IconComponent props.",
    },
    storybookOverrides: {
      table: { category: "Icons" },
    },
  }),
  trailingIcon: withMeta(IconComponentSchema.optional(), {
    description: "Trailing icon configuration object containing all IconComponent props. Icon appears after the button content.",
    displayName: "Trailing Icon",
    builderOverrides: {
      type: "object",
      helperText: "Configure the trailing icon with name, styling, and other IconComponent props.",
    },
    storybookOverrides: {
      table: { category: "Icons" },
    },
  }),
  disabled: withMeta(z.boolean().optional(), {
    description: "Whether the button is disabled",
    displayName: "Disabled",
    builderOverrides: {
      type: "boolean",
      defaultValue: false,
    },
    storybookOverrides: {
      table: { category: "State" },
      control: { type: "boolean" },
    },
  }),
  className: withMeta(z.string().optional(), {
    description: "Additional CSS classes to apply (Tailwind utilities)",
    displayName: "Custom Classes",
    builderOverrides: {
      type: "text",
      helperText: "Apply custom Tailwind classes for additional styling",
    },
    storybookOverrides: {
      table: { category: "Advanced" },
      control: { type: "text" },
    },
  }),
})

export type CustomButtonSchemaType = z.infer<typeof CustomButtonSchema>

/**
 * Default content for CustomButton component
 */
export const DEFAULT_CUSTOM_BUTTON_CONTENT = SchemaValidation.createDefault(
  CustomButtonSchema,
  DEFAULT_BUTTON_CONTENT
)
