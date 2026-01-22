import AboutUsHeroClient from "./Client";
import { AboutUsHeroSchema, DEFAULT_CONTENT } from "./schema";
import { schemaToBuilderComponent, zodObjectToArgTypes } from "@/lib/componentSchema";

// Re-export the client component as default
export default AboutUsHeroClient;

/**
 * Centralized configuration for AboutUsHero component
 * Contains component, schema, default content, Builder.io config, and Storybook argTypes
 */
export const AboutUsHeroConfig = {
  /** The React component */
  component: AboutUsHeroClient,
    
  /** Default content matching the schema */
  defaultContent: DEFAULT_CONTENT,
  
  /** Builder.io component configuration */
  builder: schemaToBuilderComponent({
    name: "AboutUsHero",
    schema: AboutUsHeroSchema,
    defaultContent: DEFAULT_CONTENT,
  }),
  
  /** Storybook argTypes configuration */
  storybook: zodObjectToArgTypes(AboutUsHeroSchema),
} as const;
