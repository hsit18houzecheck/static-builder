import { z } from "zod";
import {
  defineComponentSchema,
  withMeta,
} from "@/lib/componentSchema";

const ContactFormFieldSchema = defineComponentSchema({
  name: withMeta(z.string(), {
    description: "Field name/identifier",
    displayName: "Name",
  }),
  label: withMeta(z.string(), {
    description: "Field label",
    displayName: "Label",
  }),
  type: withMeta(z.enum(["text", "email", "tel", "textarea", "select"]), {
    description: "Input type",
    displayName: "Type",
  }),
  placeholder: withMeta(z.string().optional(), {
    description: "Placeholder text",
    displayName: "Placeholder",
  }),
  required: withMeta(z.boolean().optional(), {
    description: "Is field required?",
    displayName: "Required",
  }),
  options: withMeta(
    z.array(
      z.object({
        value: z.string(),
        label: z.string(),
      })
    ).optional(),
    {
      description: "Options for select field",
      displayName: "Options",
    }
  ),
  errorMessage: withMeta(z.string().optional(), {
    description: "Error message to display",
    displayName: "Error Message",
  }),
});

export const ContactUsSchema = defineComponentSchema({
  eyebrow: withMeta(z.string().optional(), {
    description: "Small label text above the title",
    displayName: "Eyebrow",
  }),
  title: withMeta(z.string(), {
    description: "Section title",
    displayName: "Title",
  }),
  description: withMeta(z.string().optional(), {
    description: "Description text",
    displayName: "Description",
  }),
  formFields: withMeta(z.array(ContactFormFieldSchema), {
    description: "Form fields configuration",
    displayName: "Form Fields",
    builderOverrides: {
      defaultValue: [],
    },
  }),
  submitButtonLabel: withMeta(z.string(), {
    description: "Submit button text",
    displayName: "Submit Button Label",
  }),
  successMessage: withMeta(z.string().optional(), {
    description: "Success message after form submission",
    displayName: "Success Message",
  }),
  errorMessage: withMeta(z.string().optional(), {
    description: "Error message on form submission failure",
    displayName: "Error Message",
  }),
  validationErrorMessage: withMeta(z.string().optional(), {
    description: "Validation error message",
    displayName: "Validation Error Message",
  }),
});

export type ContactUsProps = z.infer<typeof ContactUsSchema>;
export type ContactFormField = z.infer<typeof ContactFormFieldSchema>;
