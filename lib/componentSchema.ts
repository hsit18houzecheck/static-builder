/**
 * V3: Schema-Based Approach
 * 
 * Define component schemas once, derive everything else:
 * - TypeScript types (compile-time)
 * - Builder.io configs (runtime)
 * - Storybook argTypes (runtime)
 * - Runtime validation (bonus!)
 * 
 * This requires a runtime schema library like Zod
 */

import { z } from "zod";
import type { Input, Component } from "@builder.io/sdk";
import type { InputType } from "storybook/internal/csf";


/**
 * Schema metadata for Builder.io and Storybook
 */
export type SchemaMetadata = {
  /** Description shown in both Builder.io and Storybook */
  description?: string;
  /** Display name used in both Builder.io (as friendlyName) and Storybook (as name) */
  displayName?: string;
  /** Builder.io specific overrides (helperText, hideFromUI, type, etc.) */
  builderOverrides?: Partial<Input>;
  /** Storybook specific overrides (control, table, etc.) */
  storybookOverrides?: Partial<InputType>;
};
/**
 * Extended Zod schema with metadata
 */
export type ZodWithMeta<T extends z.ZodTypeAny = z.ZodTypeAny> = T & {
  _meta?: SchemaMetadata;
};

/**
 * Add metadata to a Zod schema
 */
export function withMeta<T extends z.ZodTypeAny>(
  schema: T,
  meta: SchemaMetadata
): ZodWithMeta<T> {
  const extended = schema as ZodWithMeta<T>;
  extended._meta = meta;
  return extended;
}

/**
 * Convert Zod schema to Builder.io Input type
 */
export function zodToBuilderInput(
  name: string,
  schema: any,
  defaultValue?: any
): Input {
  // Extract metadata before unwrapping (metadata might be on optional/nullable wrapper)
  let meta = (schema as ZodWithMeta)._meta;
  let unwrappedSchema = schema;

  // Handle optional/nullable - preserve metadata from wrapper
  if (schema instanceof z.ZodOptional || schema instanceof z.ZodNullable) {
    unwrappedSchema = schema.unwrap();
    // Merge metadata: wrapper metadata takes precedence, but merge builderOverrides
    const unwrappedMeta = (unwrappedSchema as ZodWithMeta)._meta;
    if (meta || unwrappedMeta) {
      meta = {
        ...unwrappedMeta,
        ...meta,
        // Merge builderOverrides deeply
        builderOverrides: {
          ...unwrappedMeta?.builderOverrides,
          ...meta?.builderOverrides,
        },
        // Merge storybookOverrides deeply
        storybookOverrides: {
          ...unwrappedMeta?.storybookOverrides,
          ...meta?.storybookOverrides,
        },
      };
    }
    // Continue processing with unwrapped schema
    schema = unwrappedSchema;
  }

  // Infer the type
  const inferredType = inferBuilderType(schema);
  
  // Base input
  const input: Input = {
    name,
    type: inferredType,
    defaultValue,
    ...(meta?.description && { description: meta.description }),
    ...(meta?.displayName && { friendlyName: meta.displayName }),
  };
  
  // Handle arrays - add subFields
  if (schema instanceof z.ZodArray) {
    input.type = "list"; // Ensure type is "list" for arrays
    const elementSchema = schema.def.element as any;
    if (elementSchema instanceof z.ZodObject) {
      input.subFields = zodObjectToBuilderInputs(elementSchema);
    }
  }

  // Handle objects - add subFields
  if (schema instanceof z.ZodObject) {
    input.subFields = zodObjectToBuilderInputs(schema);
  }

  // Handle enums - add enum values
  if (schema instanceof z.ZodEnum) {
    input.type = "text"; // Builder.io uses 'text' or 'string' type with enum property
    input.enum = schema.options as readonly string[]; // Extract enum values from Zod schema
  }

  // Apply builder overrides last (can override any property including type if explicitly set)
  if (meta?.builderOverrides) {
    Object.assign(input, meta.builderOverrides);
  }

  return input;
}

/**
 * Convert Zod object schema to array of Builder inputs
 */
function zodObjectToBuilderInputs(schema: z.ZodObject<any>): Input[] {
  const shape = schema.shape;
  const inputs: Input[] = [];

  for (const key in shape) {
    const fieldSchema = shape[key];
    const meta = (fieldSchema as ZodWithMeta)._meta;

    if (meta?.builderOverrides?.hideFromUI) continue;

    inputs.push(zodToBuilderInput(key, fieldSchema));
  }

  return inputs;
}

/**
 * Infer Builder.io input type from Zod schema
 */
function inferBuilderType(schema: any): string {
  // Check for metadata type override first (applies to all types)
  const meta = (schema as ZodWithMeta)._meta;
  if (meta?.builderOverrides?.type) {
    return meta.builderOverrides.type as string;
  }

  // Unwrap optional/nullable
  if (schema instanceof z.ZodOptional || schema instanceof z.ZodNullable) {
    return inferBuilderType(schema.unwrap());
  }

  // Check type using instanceof
  if (schema instanceof z.ZodString) return "text";
  if (schema instanceof z.ZodNumber) return "number";
  if (schema instanceof z.ZodBoolean) return "boolean";
  if (schema instanceof z.ZodArray) return "list";
  if (schema instanceof z.ZodObject) return "object";
  if (schema instanceof z.ZodEnum) return "text"; // Will add enum property with values

  return "text";
}

/**
 * Convert Zod schema to Storybook control
 */
export function zodToStorybookControl(
  schema: any
): Partial<InputType> {
  const meta = (schema as ZodWithMeta)._meta;

  const control: Partial<InputType> = {
    ...(meta?.description && { description: meta.description }),
    ...(meta?.displayName && { name: meta.displayName }),
    ...meta?.storybookOverrides, // Can override name if needed
  };

  // Unwrap optional/nullable
  let unwrapped = schema;
  if (schema instanceof z.ZodOptional || schema instanceof z.ZodNullable) {
    unwrapped = schema.unwrap();
  }

  // Infer control type based on Zod schema type
  if (unwrapped instanceof z.ZodString) {
    control.control = "text";
  } else if (unwrapped instanceof z.ZodNumber) {
    control.control = "number";
  } else if (unwrapped instanceof z.ZodBoolean) {
    control.control = "boolean";
  } else if (unwrapped instanceof z.ZodEnum) {
    control.control = "select";
    control.options = (unwrapped as any)._def?.values || [];
  } else if (unwrapped instanceof z.ZodArray || unwrapped instanceof z.ZodObject) {
    control.control = "object";
  }

  return control;
}

/**
 * Convert Zod object schema to Storybook argTypes
 */
/**
 * Convert Zod schema to Storybook argTypes
 * Returns a record of InputType objects (Storybook's ArgTypes structure)
 */
export function zodObjectToArgTypes<T extends z.ZodObject<any>>(
  schema: T
): Record<string, Partial<InputType>> {
  const shape = schema.shape;
  const argTypes: Record<string, Partial<InputType>> = {};

  for (const key in shape) {
    const fieldSchema = shape[key];
    argTypes[key] = zodToStorybookControl(fieldSchema);
  }

  return argTypes;
}

/**
 * Create a component schema definition
 * 
 * @example
 * ```typescript
 * const AboutUsHeroSchema = defineComponentSchema({
 *   eyebrow: withMeta(
 *     z.string(),
 *     { description: "Eyebrow text", friendlyName: "Eyebrow" }
 *   ),
 *   title: withMeta(
 *     z.string().min(10).max(100),
 *     { description: "Main heading", category: "Content" }
 *   ),
 *   logoList: z.array(
 *     z.object({
 *       name: withMeta(z.string(), { description: "Logo name" }),
 *       url: withMeta(z.string().url(), { 
 *         description: "Logo URL",
 *         builderOverrides: { type: "file" }
 *       })
 *     })
 *   )
 * });
 * 
 * // Auto-derive TypeScript type
 * type AboutUsHeroProps = z.infer<typeof AboutUsHeroSchema>;
 * 
 * // Auto-generate Builder config
 * const builderConfig = schemaToBuilderComponent({
 *   name: "AboutUsHero",
 *   schema: AboutUsHeroSchema,
 *   defaultContent: DEFAULT_CONTENT
 * });
 * 
 * // Auto-generate Storybook argTypes
 * const argTypes = zodObjectToArgTypes(AboutUsHeroSchema);
 * ```
 */
export function defineComponentSchema<T extends z.ZodRawShape>(shape: T) {
  return z.object(shape);
}

/**
 * Generate Builder.io component config from schema
 */
export function schemaToBuilderComponent<T extends z.ZodObject<any>>(config: {
  name: string;
  schema: T;
  defaultContent: z.infer<T>;
  componentOptions?: Partial<Component>;
}): Component {
  const { name, schema, defaultContent, componentOptions } = config;

  return {
    name,
    inputs: zodObjectToBuilderInputs(schema).map((input) => {
      // Add default values from defaultContent
      if (defaultContent[input.name] !== undefined) {
        input.defaultValue = defaultContent[input.name];
      }
      return input;
    }),
    ...componentOptions,
  };
}

/**
 * Validation helpers
 */
export const SchemaValidation = {
  /**
   * Validate data against schema
   */
  validate<T extends z.ZodTypeAny>(
    schema: T,
    data: unknown
  ): { success: true; data: z.infer<T> } | { success: false; errors: string[] } {
    const result = schema.safeParse(data);
    if (result.success) {
      return { success: true, data: result.data };
    }
    return {
      success: false,
      errors: result.error.issues.map((e: any) => `${e.path.join(".")}: ${e.message}`),
    };
  },

  /**
   * Create a validated default content
   */
  createDefault<T extends z.ZodObject<any>>(
    schema: T,
    data: z.infer<T>
  ): z.infer<T> {
    return schema.parse(data);
  },
};
