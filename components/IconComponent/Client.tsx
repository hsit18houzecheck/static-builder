"use client"

import { memo } from "react"
import { ICON_MAP } from "./icons"
import { IconComponentSchemaType } from "./schema"


const IconComponent = memo(function IconComponent({
  name,
  className = "size-5",
  size,
  color,
  strokeWidth = 0,
  fallback = null,
  "aria-label": ariaLabel,
}: IconComponentSchemaType ) {
  // Get the icon component from the predefined icon map
  const IconElement = name ? ICON_MAP[name] : undefined;
  // Return fallback if icon not found
  if (!IconElement) {
    if (fallback) {
      // If fallback is a string (likely SVG), render it with dangerouslySetInnerHTML
      if (typeof fallback === "string") {
        return (
          <span
            className={className}
            dangerouslySetInnerHTML={{ __html: fallback }}
            aria-label={ariaLabel}
          />
        )
      }
      // Otherwise render as React node
      return <>{fallback}</>
    }
    console.warn(`Icon "${name}" not found in predefined icon list`)
    return null
  }

  // Build style object for strokeWidth if provided
  // Apply strokeWidth via CSS for SVG elements
  const style = strokeWidth
    ? { strokeWidth: `${strokeWidth}` } as React.CSSProperties
    : undefined

  // Render the icon with props
  return (
    <IconElement
      className={className}
      size={size}
      color={color}
      style={style}
      strokeWidth={strokeWidth}
      aria-label={ariaLabel}
    />
  )
})

IconComponent.displayName = "IconComponent"

export default IconComponent
