import CustomButton from "./Client"
import {
  CustomButtonSchema,
  DEFAULT_CUSTOM_BUTTON_CONTENT,
} from "./schema"
import {
  schemaToBuilderComponent,
  zodObjectToArgTypes,
} from "@/lib/componentSchema"

// Default export - main CustomButton component
export default CustomButton

/**
 * CustomButton configuration for Builder.io and Storybook integration
 */
export const CustomButtonConfig = {
  component: CustomButton,
  schema: CustomButtonSchema,
  defaultContent: DEFAULT_CUSTOM_BUTTON_CONTENT as any,
  builder: schemaToBuilderComponent({
    name: "CustomButton",
    schema: CustomButtonSchema,
    defaultContent: DEFAULT_CUSTOM_BUTTON_CONTENT as any,
  }),
  storybook: zodObjectToArgTypes(CustomButtonSchema),
} as const
