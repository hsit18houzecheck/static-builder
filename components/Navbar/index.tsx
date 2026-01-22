import NavBarClient from "./Client";
import { getCMSData, CMS_KEYS } from "@/lib/cms";
import type { NavigationContent } from "./types";
import { DEFAULT_CONTENT } from "./constants";
import { schemaToBuilderComponent, zodObjectToArgTypes } from "@/lib/componentSchema";
import { NavbarSchema } from "./schema";

export default async function Navbar() {
  let data = DEFAULT_CONTENT as NavigationContent;

  try {
    const cmsData = await getCMSData<NavigationContent>(
      CMS_KEYS.NAVIGATION_LINKS, { cachebust: true, cache: false }
    );

    if (cmsData) {
      data = cmsData;
    }
  } catch (error) {
    console.error("Failed to fetch navigation links from cms:", error);
  }

  return (
    <NavBarClient
      links={data.links}
      logo={data.logo}
      logoMobile={data.logoMobile}
      partnerLink={data.partnerLink}
      contactNumber={data.contactNumber}
    />
  );
}

/**
 * Centralized configuration for Navbar component
 * Contains component, schema, default content, Builder.io config, and Storybook argTypes
 */
export const NavbarConfig = {
  /** The React component */
  component: NavBarClient,
  
  /** Zod schema for validation and type inference */
  schema: NavbarSchema,
  
  /** Default content matching the schema */
  defaultContent: DEFAULT_CONTENT,
  
  /** Builder.io component configuration */
  builder: schemaToBuilderComponent({
    name: "NavBar",
    schema: NavbarSchema,
    defaultContent: DEFAULT_CONTENT,
  }),
  
  /** Storybook argTypes configuration */
  storybook: zodObjectToArgTypes(NavbarSchema),
} as const;