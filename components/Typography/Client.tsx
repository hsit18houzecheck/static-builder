"use client"

import { cn } from "@/lib/utils"
import type { TypographyProps } from "./types"
import {
  TYPOGRAPHY_STYLES,
  VARIANT_TO_ELEMENT,
  getFontClassForVariant,
} from "./constants"

const Typography = ({
  variant = "p",
  className,
  children,
  href,
  htmlFor,
  ...props
}: TypographyProps) => {
  const Component = VARIANT_TO_ELEMENT[variant] || "p"

  // Get the CSS class for the variant
  const variantClass = TYPOGRAPHY_STYLES[variant] || TYPOGRAPHY_STYLES.p

  // Get the font family class for the variant
  const fontClass = getFontClassForVariant(variant)

  // Prepare component-specific props
  const componentProps: React.HTMLAttributes<HTMLElement> & {
    href?: string
    htmlFor?: string
  } = {
    className: cn(fontClass, variantClass, className),
    ...props,
  }

  // Add href for link elements
  if (Component === "a" && href) {
    componentProps.href = href
  }

  // Add htmlFor for label elements
  if (Component === "label" && htmlFor) {
    componentProps.htmlFor = htmlFor
  }

  return <Component {...componentProps}>{children}</Component>
}

Typography.displayName = "Typography"

export default Typography
