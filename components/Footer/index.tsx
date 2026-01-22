import FooterClient from "./Client";
import { getCMSData, CMS_KEYS } from "@/lib/cms";
import { DEFAULT_CONTENT } from "./constants";
import { FooterContent } from "./types";
import { FooterSchema } from "./schema";
import { schemaToBuilderComponent, zodObjectToArgTypes } from "@/lib/componentSchema";

export default async function Footer() {
  let content = DEFAULT_CONTENT as FooterContent;
  try {
    const cmsData = await getCMSData<FooterContent>(CMS_KEYS.FOOTER_CONTENT, { cachebust: true, cache: false });

    if (cmsData) {
      content = cmsData;
    }
  } catch (e) {
    console.error("Failed to fetch footer content from cms:", e);
  }

  return (
    <FooterClient
      brand={content.brand}
      officeHours={content.officeHours}
      contactUs={content.contactUs}
      linkGroups={content.linkGroups}
      policyAndTermsLinks={content.policyAndTermsLinks}
      copyright={content.copyright}
      socials={content.socials}
    />
  );
}

/**
 * Centralized configuration for Footer component
 * Contains component, schema, default content, Builder.io config, and Storybook argTypes
 */
export const FooterConfig = {
  /** The React component */
  component: FooterClient,
  
  /** Zod schema for validation and type inference */
  schema: FooterSchema,
  
  /** Default content matching the schema */
  defaultContent: DEFAULT_CONTENT,
  
  /** Builder.io component configuration */
  builder: schemaToBuilderComponent({
    name: "Footer",
    schema: FooterSchema,
    defaultContent: DEFAULT_CONTENT,
  }),
  
  /** Storybook argTypes configuration */
  storybook: zodObjectToArgTypes(FooterSchema),
} as const;
