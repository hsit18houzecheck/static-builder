import type { HTMLAttributes, ReactNode } from "react"

export type TypographyElement = 
  | "h1" 
  | "h2" 
  | "h3" 
  | "h4" 
  | "h5" 
  | "h6" 
  | "p" 
  | "span" 
  | "blockquote" 
  | "code" 
  | "div"
  | "small"
  | "a"
  | "label"

export type TypographyVariant =
  // Headers (FreightDisp Pro)
  | "overline"
  | "display"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6" // Legacy
  // Subheaders (Open Sauce One)
  | "s1"
  // Paragraphs (Open Sauce One)
  | "p"
  | "caption"
  | "link"
  | "lead" // Legacy
  | "tag"
  | "inputLabel"
  | "inputText"
  | "helperText"
  // Legacy/Utility
  | "large" // Legacy
  | "small" // Legacy
  | "muted" // Legacy
  | "blockquote"
  | "code"

export type TypographyProps = {
  /**
   * The HTML element to render
   */
  as?: TypographyElement
  /**
   * The visual style variant to apply (from Houzecheck Design System)
   */
  variant?: TypographyVariant
  /**
   * Additional CSS classes
   */
  className?: string
  /**
   * Content to render
   */
  children?: ReactNode
  /**
   * For link variant - href attribute
   */
  href?: string
  /**
   * For input label variant - htmlFor attribute
   */
  htmlFor?: string
} & HTMLAttributes<HTMLElement>
