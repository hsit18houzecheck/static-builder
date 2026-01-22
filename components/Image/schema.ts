import { z } from "zod"
import {
  defineComponentSchema,
  withMeta,
  SchemaValidation,
} from "@/lib/componentSchema"
import type { ImageComponentProps } from "./types"

/**
 * Zod schema for Image component props
 * Defines all configurable properties with metadata for Builder.io and Storybook
 */
export const ImageSchema = defineComponentSchema({
  src: withMeta(z.string(), {
    description: "Image source URL or path",
    displayName: "Image Source",
    builderOverrides: {
      type: "file",
      allowedFileTypes: ["jpeg", "jpg", "png", "gif", "webp", "svg", "avif"],
      helperText: "Upload an image or enter an image URL/path",
      required: true,
    },
    storybookOverrides: {
      table: { category: "Image" },
      control: { type: "text" },
    },
  }),
  alt: withMeta(z.string(), {
    description: "Alternative text for the image (required for accessibility)",
    displayName: "Alt Text",
    builderOverrides: {
      type: "longText",
      helperText: "Describe the image for screen readers and SEO",
      required: true,
    },
    storybookOverrides: {
      table: { category: "Accessibility" },
      control: { type: "text" },
    },
  }),
  width: withMeta(z.number().optional(), {
    description: "Image width in pixels (required unless using 'fill' prop)",
    displayName: "Width (px)",
    builderOverrides: {
      type: "number",
      helperText: "Width in pixels. Required unless 'fill' is enabled.",
    },
    storybookOverrides: {
      table: { category: "Dimensions" },
      control: { type: "number", min: 1, max: 5000 },
    },
  }),
  height: withMeta(z.number().optional(), {
    description: "Image height in pixels (required unless using 'fill' prop)",
    displayName: "Height (px)",
    builderOverrides: {
      type: "number",
      helperText: "Height in pixels. Required unless 'fill' is enabled.",
    },
    storybookOverrides: {
      table: { category: "Dimensions" },
      control: { type: "number", min: 1, max: 5000 },
    },
  }),
  fill: withMeta(z.boolean().optional(), {
    description: "Fill the parent container (requires relative positioning on parent)",
    displayName: "Fill Container",
    builderOverrides: {
      type: "boolean",
      defaultValue: false,
      helperText: "Fill parent container. Requires parent to have position: relative",
    },
    storybookOverrides: {
      table: { category: "Layout" },
      control: { type: "boolean" },
    },
  }),
  sizes: withMeta(z.string().optional(), {
    description: "Responsive image sizes (e.g., '(max-width: 768px) 100vw, 50vw')",
    displayName: "Sizes",
    builderOverrides: {
      type: "text",
      helperText: "CSS media query sizes for responsive images",
    },
    storybookOverrides: {
      table: { category: "Responsive" },
      control: { type: "text" },
    },
  }),
  quality: withMeta(z.number().min(1).max(100).optional(), {
    description: "Image quality (1-100, default: 75)",
    displayName: "Quality",
    builderOverrides: {
      type: "number",
      defaultValue: 75,
      helperText: "Image quality from 1 (lowest) to 100 (highest)",
    },
    storybookOverrides: {
      table: { category: "Optimization" },
      control: { type: "range", min: 1, max: 100, step: 1 },
    },
  }),
  priority: withMeta(z.boolean().optional(), {
    description: "Priority loading for above-the-fold images",
    displayName: "Priority Load",
    builderOverrides: {
      type: "boolean",
      defaultValue: false,
      helperText: "Enable for images above the fold to prevent layout shift",
    },
    storybookOverrides: {
      table: { category: "Performance" },
      control: { type: "boolean" },
    },
  }),
  placeholder: withMeta(z.enum(["blur", "empty"]).optional(), {
    description: "Placeholder type while image loads",
    displayName: "Placeholder",
    builderOverrides: {
      type: "text",
      enum: [
        { label: "Blur (requires blurDataURL)", value: "blur" },
        { label: "Empty (transparent)", value: "empty" },
      ],
      defaultValue: "empty",
      helperText: "Choose placeholder type. 'blur' requires blurDataURL prop.",
    },
    storybookOverrides: {
      table: { category: "Loading" },
      control: { type: "select" },
    },
  }),
  blurDataURL: withMeta(z.string().optional(), {
    description: "Base64 encoded blur placeholder image",
    displayName: "Blur Data URL",
    builderOverrides: {
      type: "longText",
      helperText: "Base64 encoded small image for blur placeholder effect",
      showIf: "options.get('placeholder') === 'blur'",
    },
    storybookOverrides: {
      table: { category: "Loading" },
      control: { type: "text" },
    },
  }),
  className: withMeta(z.string().optional(), {
    description: "Additional CSS classes (Tailwind utilities)",
    displayName: "CSS Classes",
    builderOverrides: {
      type: "text",
      helperText: "e.g., 'rounded-lg object-cover'",
    },
    storybookOverrides: {
      table: { category: "Style" },
      control: { type: "text" },
    },
  }),
  unoptimized: withMeta(z.boolean().optional(), {
    description: "Disable Next.js image optimization",
    displayName: "Unoptimized",
    builderOverrides: {
      type: "boolean",
      defaultValue: false,
      helperText: "Disable image optimization (not recommended)",
    },
    storybookOverrides: {
      table: { category: "Advanced" },
      control: { type: "boolean" },
    },
  }),
})

/**
 * Default content for Image component
 */
export const DEFAULT_IMAGE_CONTENT: ImageComponentProps =
  SchemaValidation.createDefault(ImageSchema, {
    src: "/placeholder.jpg",
    alt: "Image description",
    width: 800,
    height: 600,
    className: "",
  }) as ImageComponentProps
