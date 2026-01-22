/**
 * Backward compatibility re-export
 * 
 * The Typography component has been moved to components/Typography/
 * This file provides backward compatibility for existing imports
 * 
 * @deprecated Import from "@/components/Typography" instead
 * 
 * BREAKING CHANGE: Individual component exports (H1, H2, P, etc.) have been removed.
 * Use the main Typography component with the `variant` prop instead:
 * 
 * @example
 * ```tsx
 * // Old way (no longer supported):
 * import { H1, P } from "@/components/ui/typography"
 * <H1>Heading</H1>
 * <P>Paragraph</P>
 * 
 * // New way:
 * import { Typography } from "@/components/Typography"
 * <Typography variant="h1">Heading</Typography>
 * <Typography variant="p">Paragraph</Typography>
 * ```
 */

export { default as Typography } from "../Typography/Client"

export type {
  TypographyProps,
  TypographyVariant,
  TypographyElement,
} from "../Typography/types"
