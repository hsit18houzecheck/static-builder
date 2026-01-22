/**
 * Houzecheck Design System - Typography CSS Classes
 * 
 * These classes are defined in app/globals.css using Tailwind's @layer components
 * Mobile-first responsive approach: Mobile (base) → Desktop (md: 768px+)
 * 
 * Font Families:
 * - FreightDisp Pro: Headers (display, heading1-heading5)
 * - Open Sauce One: Subheaders, paragraphs, interactions
 * 
 * Benefits of using CSS classes over inline Tailwind:
 * - Cleaner code and better separation of concerns
 * - Easier to maintain and update styles globally
 * - Better performance (no duplicate class definitions)
 * - Can be reused outside of the Typography component
 */

import type { TypographyVariant } from "./types"

/**
 * Variants that use FreightDisp Pro font
 * Headers and display text use this serif font
 */
export const FREIGHT_FONT_VARIANTS: ReadonlyArray<TypographyVariant> = [
  "display",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6", // Legacy
] as const

/**
 * Helper function to determine which font class to use for a variant
 */
export const getFontClassForVariant = (variant: TypographyVariant): string => {
  if (FREIGHT_FONT_VARIANTS.includes(variant)) {
    return "font-freight"
  }
  return ""
}

export const TYPOGRAPHY_STYLES = {
  overline: "eyebrow-overline",
  display: "display",
  h1: "heading1",
  h2: "heading2",
  h3: "heading3",
  h4: "heading4",
  h5: "heading5",
  
  // Subheaders - Open Sauce One (mobile → desktop)
  s1: "subheading1",
  
  // Paragraphs - Open Sauce One (mobile → desktop)
  p: "paragraph",
  caption: "caption",
  link: "link",
  
  tag: "tag",
  inputLabel: "input-label",
  inputText: "input-text",
  helperText: "helper-text",
  
  // Legacy variants (for backward compatibility)
  h6: "heading6",
  lead: "lead",
  large: "large",
  small: "small",
  muted: "muted",
  blockquote: "blockquote",
  code: "code",
} as const

/**
 * Default element mapping for each variant
 * When 'as' prop is not provided, use this mapping
 */
export const VARIANT_TO_ELEMENT = {
  overline: "p",
  display: "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6", // Legacy variant
  s1: "p",
  p: "p",
  lead: "p", // Legacy variant
  large: "div", // Legacy variant
  small: "small", // Legacy variant
  muted: "p", // Legacy variant
  caption: "p",
  link: "a",
  tag: "span",
  inputLabel: "label",
  inputText: "span",
  helperText: "span",
  blockquote: "blockquote",
  code: "code",
} as const

/**
 * Default content for the Typography component
 */
export const DEFAULT_TYPOGRAPHY_CONTENT = {
  variant: "p" as TypographyVariant,
  as: "p" as const,
  children: "Default Typography Content",
  className: "",
}
