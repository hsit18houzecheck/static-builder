import Image from "./Client"
import {
  ImageSchema,
  DEFAULT_IMAGE_CONTENT,
} from "./schema"
import {
  schemaToBuilderComponent,
  zodObjectToArgTypes,
} from "@/lib/componentSchema"

// Default export - main Image component
export default Image

// Named export for convenience
export { Image }

// Export types
export type { ImageComponentProps } from "./types"

/**
 * Image configuration for Builder.io and Storybook integration
 */
export const ImageConfig = {
  component: Image,
  schema: ImageSchema,
  defaultContent: DEFAULT_IMAGE_CONTENT as any,
  builder: schemaToBuilderComponent({
    name: "Next Image",
    schema: ImageSchema,
    defaultContent: DEFAULT_IMAGE_CONTENT as any,
  }),
  storybook: zodObjectToArgTypes(ImageSchema),
} as const
