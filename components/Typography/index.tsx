import Typography from "./Client"
import { TypographySchema, DEFAULT_TYPOGRAPHY_CONTENT } from "./schema"
import {
  schemaToBuilderComponent,
  zodObjectToArgTypes,
} from "@/lib/componentSchema"

/**
 * Main Typography component export
 * 
 * A single, reusable component for all typography needs.
 * Use the `variant` prop to specify the style.
 * 
 * @example
 * ```tsx
 * import { Typography } from "@/components/Typography"
 * 
 * <Typography variant="h1">Main Heading</Typography>
 * <Typography variant="p">Body text</Typography>
 * <Typography variant="buttonDefault">Click me</Typography>
 * ```
 */
export default Typography

// Export types
export type { TypographyProps, TypographyVariant, TypographyElement } from "./types"

/**
 * Typography configuration for Builder.io and Storybook integration
 * 
 * Contains schema, default content, Builder.io config, and Storybook argTypes
 */
export const TypographyConfig = {
  component: Typography,
  schema: TypographySchema,
  defaultContent: DEFAULT_TYPOGRAPHY_CONTENT as any,
  builder: schemaToBuilderComponent({
    name: "Typography",
    schema: TypographySchema,
    defaultContent: DEFAULT_TYPOGRAPHY_CONTENT as any,
  }),
  storybook: zodObjectToArgTypes(TypographySchema),
} as const
