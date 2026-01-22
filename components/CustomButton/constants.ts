import { ButtonVariant, CustomButtonSchemaType } from "./schema"

/**
 * Button variant styles - references CSS classes defined in app/globals.css
 */
export const BUTTON_VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary: "button-primary",
  secondary: "button-secondary",
  ghost: "button-ghost",
}

export const DEFAULT_BUTTON_CONTENT: CustomButtonSchemaType = {
  label: "Button Label",
  variant: "primary",
  showLabel: true,
  disabled: false,
}
