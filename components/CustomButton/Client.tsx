"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import {
  BUTTON_VARIANT_STYLES,
} from "./constants"
import { IconComponent } from "@/components/IconComponent"
import { CustomButtonSchemaType } from "./schema"

const CustomButton = React.forwardRef<HTMLButtonElement, CustomButtonSchemaType & { children?: React.ReactNode }>(
  (
    {
      label,
      variant = "primary",
      showLabel = true,
      leadingIcon,
      trailingIcon,
      className: buttonClassName,
      disabled = false,
      children,
      ...props
    },
    ref
  ) => {
    // Determine what content to display: children takes precedence over label
    const buttonContent = children || (showLabel && label) || ""

    // Render leading icon component with all IconComponent props
    const leadingIconElement = (leadingIcon?.name || leadingIcon?.fallback) ? (
      <IconComponent
        name={leadingIcon.name}
        className={leadingIcon.className || "size-5"}
        size={leadingIcon.size}
        color={leadingIcon.color}
        strokeWidth={leadingIcon.strokeWidth}
        fallback={leadingIcon.fallback}
        aria-label={leadingIcon["aria-label"] || "Leading icon"}
      />
    ) : null

    // Render trailing icon component with all IconComponent props
    const trailingIconElement = (trailingIcon?.name || trailingIcon?.fallback) ? (
      <IconComponent
        name={trailingIcon.name}
        className={trailingIcon.className || "size-5"}
        size={trailingIcon.size}
        color={trailingIcon.color}
        strokeWidth={trailingIcon.strokeWidth}
        fallback={trailingIcon.fallback}
        aria-label={trailingIcon["aria-label"] || "Trailing icon"}
      />
    ) : null

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(
          "button-base",
          BUTTON_VARIANT_STYLES[variant],
          buttonClassName
        )}
        {...props}
      >
        {leadingIconElement}
        {buttonContent && <span>{buttonContent}</span>}
        {trailingIconElement}
      </button>
    )
  }
)

CustomButton.displayName = "CustomButton"

export default CustomButton
