import { z } from "zod";
import {
  defineComponentSchema,
  withMeta,
} from "@/lib/componentSchema";

// Define the schema
export const NavbarSchema = defineComponentSchema({
  contactNumber: withMeta(z.string(), {
    description: "Contact phone number displayed in navbar",
    displayName: "Contact Number",
    builderOverrides: {
      helperText: "e.g., '0330 113 1133'",
    },
    storybookOverrides: {
      table: { category: "Contact" },
    },
  }),

  logo: withMeta(
    z.object({
      url: withMeta(z.string(), {
        description: "Logo image URL for desktop",
        displayName: "Logo URL",
        builderOverrides: {
          type: "file",
          allowedFileTypes: ["image/png", "image/jpeg", "image/webp", "image/svg+xml"],
        },
      }),
    }),
    {
      description: "Desktop logo configuration",
      displayName: "Logo",
      storybookOverrides: {
        table: { category: "Branding" },
      },
    }
  ),

  logoMobile: withMeta(
    z.object({
      url: withMeta(z.string(), {
        description: "Logo image URL for mobile",
        displayName: "Mobile Logo URL",
        builderOverrides: {
          type: "file",
          allowedFileTypes: ["image/png", "image/jpeg", "image/webp", "image/svg+xml"],
        },
      }),
    }),
    {
      description: "Mobile logo configuration",
      displayName: "Mobile Logo",
      storybookOverrides: {
        table: { category: "Branding" },
      },
    }
  ),

  partnerLink: withMeta(
    z.object({
      label: withMeta(z.string(), {
        description: "Link text",
        displayName: "Label",
      }),
      url: withMeta(z.string(), {
        description: "Link URL",
        displayName: "URL",
      }),
    }),
    {
      description: "Partner/CTA link in navbar",
      displayName: "Partner Link",
      builderOverrides: {
        helperText: "e.g., 'Become a Partner'",
      },
      storybookOverrides: {
        table: { category: "Links" },
      },
    }
  ),

  links: withMeta(
    z.array(
      z.object({
        label: withMeta(z.string(), {
          description: "Navigation link label",
          displayName: "Label",
        }),
        url: withMeta(z.string(), {
          description: "Navigation link URL",
          displayName: "URL",
        }),
        children: withMeta(
          z
            .array(
              z.object({
                label: withMeta(z.string(), {
                  description: "Child link label",
                  displayName: "Label",
                }),
                url: withMeta(z.string(), {
                  description: "Child link URL",
                  displayName: "URL",
                }),
              })
            )
            .optional(),
          {
            description: "Optional dropdown menu items",
            displayName: "Children",
          }
        ),
      })
    ),
    {
      description: "Main navigation links",
      displayName: "Navigation Links",
      builderOverrides: {
        helperText: "Add navigation items with optional dropdown children",
      },
      storybookOverrides: {
        table: { category: "Links" },
      },
    }
  ),
});

// Default content
export const DEFAULT_CONTENT = {
  links: [
    {
      label: "Our Services",
      url: "/services",
      children: [
        { label: "RICS Level 2 Survey", url: "/services/level-2-survey" },
        { label: "RICS Level 3 Survey", url: "/services/level-3-survey" },
        { label: "RICS Valuation", url: "/services/valuation" },
      ],
    },
    {
      label: "About Us",
      url: "/about",
      children: [
        { label: "Our Story", url: "/about/story" },
        { label: "Our Team", url: "/about/team" },
        { label: "Careers", url: "/about/careers" },
      ],
    },
    {
      label: "Understand Your Property",
      url: "/understand-property",
    },
    {
      label: "Help & Support",
      url: "/support",
      children: [
        { label: "FAQs", url: "/support/faqs" },
        { label: "Contact Us", url: "/support/contact" },
        { label: "Resources", url: "/support/resources" },
      ],
    },
  ],
  logo: { url: "/assets/images/hc-logo.webp" },
  logoMobile: { url: "/assets/images/hc-mobile-logo.webp" },
  partnerLink: {
    label: "Become a Partner",
    url: "/",
  },
  contactNumber: "0330 113 1133",
};




