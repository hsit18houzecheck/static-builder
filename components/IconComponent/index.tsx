import IconComponent from "./Client"
import {
  IconComponentSchema,
  DEFAULT_ICON_CONTENT,
} from "./schema"
import {
  schemaToBuilderComponent,
  zodObjectToArgTypes,
} from "@/lib/componentSchema"

// Default export - main IconComponent
export default IconComponent

// Named export for convenience
export { IconComponent }

/**
 * IconComponent configuration for Builder.io and Storybook integration
 */
export const IconComponentConfig = {
  component: IconComponent,
  schema: IconComponentSchema,
  defaultContent: DEFAULT_ICON_CONTENT,
  builder: schemaToBuilderComponent({
    name: "Icon",
    schema: IconComponentSchema,
    defaultContent: DEFAULT_ICON_CONTENT,
  }),
  storybook: zodObjectToArgTypes(IconComponentSchema),
} as const
