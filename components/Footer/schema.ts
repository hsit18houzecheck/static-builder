import { z } from "zod";
import {
  defineComponentSchema,
  withMeta,
} from "@/lib/componentSchema";

// Define the schema
export const FooterSchema = defineComponentSchema({
  brand: withMeta(
    z.object({
      logo: withMeta(z.string(), {
        description: "Footer logo image URL",
        displayName: "Logo",
        builderOverrides: {
          type: "file",
          allowedFileTypes: ["image/png", "image/jpeg", "image/webp", "image/svg+xml"],
        },
      }),
      tagLine: withMeta(z.string(), {
        description: "Brand tagline text",
        displayName: "Tagline",
        builderOverrides: {
          type: "longText",
        },
      }),
    }),
    {
      description: "Brand information (logo and tagline)",
      displayName: "Brand",
      storybookOverrides: {
        table: { category: "Branding" },
      },
    }
  ),

  officeHours: withMeta(
    z.object({
      label: withMeta(z.string(), {
        description: "Office hours section label",
        displayName: "Label",
      }),
      weekdays: withMeta(z.string(), {
        description: "Weekday office hours",
        displayName: "Weekdays",
      }),
      saturdays: withMeta(z.string(), {
        description: "Saturday office hours",
        displayName: "Saturdays",
      }),
    }),
    {
      description: "Office hours information",
      displayName: "Office Hours",
      storybookOverrides: {
        table: { category: "Contact" },
      },
    }
  ),

  contactUs: withMeta(
    z.object({
      label: withMeta(z.string(), {
        description: "Contact section label",
        displayName: "Label",
      }),
      options: withMeta(
        z.array(
          z.object({
            develop: withMeta(z.boolean().optional(), {
              description: "Show in development environment",
              displayName: "Development",
            }),
            staging: withMeta(z.boolean().optional(), {
              description: "Show in staging environment",
              displayName: "Staging",
            }),
            production: withMeta(z.boolean().optional(), {
              description: "Show in production environment",
              displayName: "Production",
            }),
            label: withMeta(z.string(), {
              description: "Contact option display text",
              displayName: "Label",
            }),
            url: withMeta(z.string(), {
              description: "Contact option URL (tel: or mailto:)",
              displayName: "URL",
            }),
          })
        ),
        {
          description: "Contact options (phone, email, etc.)",
          displayName: "Contact Options",
        }
      ),
    }),
    {
      description: "Contact information section",
      displayName: "Contact Us",
      storybookOverrides: {
        table: { category: "Contact" },
      },
    }
  ),

  linkGroups: withMeta(
    z.array(
      z.object({
        group: withMeta(
          z.array(
            z.object({
              develop: withMeta(z.boolean().optional(), {
                description: "Show in development",
                displayName: "Development",
              }),
            })
          ),
          {
            description: "Group visibility settings",
            displayName: "Group",
          }
        ),
        subGroup: withMeta(
          z.array(
            z.object({
              develop: withMeta(z.boolean().optional(), {
                description: "Show in development",
                displayName: "Development",
              }),
              staging: withMeta(z.boolean().optional(), {
                description: "Show in staging",
                displayName: "Staging",
              }),
              production: withMeta(z.boolean().optional(), {
                description: "Show in production",
                displayName: "Production",
              }),
              label: withMeta(z.string(), {
                description: "SubGroup heading",
                displayName: "Label",
              }),
              links: withMeta(
                z.array(
                  z.object({
                    develop: withMeta(z.boolean().optional(), {
                      description: "Show in development",
                      displayName: "Development",
                    }),
                    staging: withMeta(z.boolean().optional(), {
                      description: "Show in staging",
                      displayName: "Staging",
                    }),
                    production: withMeta(z.boolean().optional(), {
                      description: "Show in production",
                      displayName: "Production",
                    }),
                    label: withMeta(z.string(), {
                      description: "Link text",
                      displayName: "Label",
                    }),
                    url: withMeta(z.string(), {
                      description: "Link URL",
                      displayName: "URL",
                    }),
                  })
                ),
                {
                  description: "Links in this subgroup",
                  displayName: "Links",
                }
              ),
            })
          ),
          {
            description: "Subgroups within this group",
            displayName: "SubGroups",
          }
        ),
      })
    ),
    {
      description: "Footer link groups organized in columns",
      displayName: "Link Groups",
      builderOverrides: {
        helperText: "Organize footer links into groups and subgroups",
      },
      storybookOverrides: {
        table: { category: "Links" },
      },
    }
  ),

  policyAndTermsLinks: withMeta(
    z.array(
      z.object({
        develop: withMeta(z.boolean().optional(), {
          description: "Show in development",
          displayName: "Development",
        }),
        staging: withMeta(z.boolean().optional(), {
          description: "Show in staging",
          displayName: "Staging",
        }),
        production: withMeta(z.boolean().optional(), {
          description: "Show in production",
          displayName: "Production",
        }),
        label: withMeta(z.string(), {
          description: "Link text",
          displayName: "Label",
        }),
        url: withMeta(z.string(), {
          description: "Link URL",
          displayName: "URL",
        }),
      })
    ),
    {
      description: "Policy and terms links (privacy, terms, etc.)",
      displayName: "Policy & Terms Links",
      storybookOverrides: {
        table: { category: "Links" },
      },
    }
  ),

  copyright: withMeta(z.string(), {
    description: "Copyright notice text",
    displayName: "Copyright",
    builderOverrides: {
      type: "longText",
      helperText: "Copyright information and company details",
    },
    storybookOverrides: {
      table: { category: "Legal" },
    },
  }),

  socials: withMeta(
    z.object({
      label: withMeta(z.string(), {
        description: "Social media section label",
        displayName: "Label",
      }),
      handles: withMeta(
        z.array(
          z.object({
            icon: withMeta(z.string(), {
              description: "Social media icon URL",
              displayName: "Icon",
              builderOverrides: {
                type: "file",
                allowedFileTypes: ["image/svg+xml", "image/png"],
              },
            }),
            label: withMeta(z.string(), {
              description: "Social platform name",
              displayName: "Label",
            }),
            url: withMeta(z.string(), {
              description: "Social profile URL",
              displayName: "URL",
            }),
          })
        ),
        {
          description: "Social media links",
          displayName: "Social Handles",
        }
      ),
    }),
    {
      description: "Social media section",
      displayName: "Socials",
      storybookOverrides: {
        table: { category: "Social" },
      },
    }
  ),
});

// Default content
export const DEFAULT_CONTENT = {
  brand: {
    logo: "/assets/images/hc-logo-footer.webp",
    tagLine:
      "A Cheaper, Faster and Objective way to\nsurvey and value residential property",
  },
  contactUs: {
    label: "Contact Us",
    options: [
      {
        develop: true,
        label: "0330 113 1133",
        production: false,
        staging: false,
        url: "tel:03301131133",
      },
      {
        develop: true,
        label: "hello@houzecheck.com",
        production: false,
        staging: false,
        url: "mailto:hello@houzecheck.com",
      },
    ],
  },
  copyright:
    "Copyright © 2025 Houzecheck Limited and Houzecheck Surveying Limited.\nHouzecheck Surveying Limited is a wholly owned subsidiary of Houzecheck Limited and is a RICS regulated firm.",
  linkGroups: [
    {
      group: [
        {
          develop: true,
        },
      ],
      subGroup: [
        {
          develop: true,
          label: "Quick Links",
          links: [
            {
              develop: true,
              label: "Home Survey",
              production: false,
              staging: false,
              url: "/home-survey",
            },
            {
              develop: true,
              label: "Building Survey",
              production: false,
              staging: false,
              url: "/building-survey",
            },
            {
              develop: true,
              label: "Property Valuation",
              production: false,
              staging: false,
              url: "/property-valuation",
            },
            {
              develop: true,
              label: "Contact us",
              production: false,
              staging: false,
              url: "/contact",
            },
          ],
          production: false,
          staging: false,
        },
        {
          develop: true,
          label: "Customers",
          links: [
            {
              develop: true,
              label: "Book a Surveyor",
              production: false,
              staging: false,
              url: "/book",
            },
          ],
          production: false,
          staging: false,
        },
      ],
    },
    {
      group: [
        {
          develop: true,
        },
      ],
      subGroup: [
        {
          develop: true,
          label: "The Company",
          links: [
            {
              develop: true,
              label: "Who we are",
              production: false,
              staging: false,
              url: "/about",
            },
            {
              develop: true,
              label: "Join as a surveyor",
              production: false,
              staging: false,
              url: "/rics-surveyor",
            },
          ],
          production: false,
          staging: false,
        },
      ],
    },
  ],
  officeHours: {
    label: "Office Hours",
    saturdays: "Saturdays - 9:00AM to 4:00PM",
    weekdays: "Monday to Friday - 9:00AM to 5:30PM",
  },
  policyAndTermsLinks: [
    {
      develop: true,
      label: "Privacy policy",
      production: false,
      staging: false,
      url: "/privacy",
    },
    {
      develop: true,
      label: "Terms and conditions",
      production: false,
      staging: false,
      url: "/terms",
    },
  ],
  socials: {
    handles: [
      {
        icon: "/assets/images/fb-logo-bw.svg",
        label: "Facebook",
        url: "https://www.facebook.com/HeyItsHouzeCheck/",
      },
      {
        icon: "/assets/images/li-logo-bw.svg",
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/houzecheck",
      },
      {
        icon: "/assets/images/insta-logo-bw.svg",
        label: "Instagram",
        url: "https://www.instagram.com/houzecheck",
      },
    ],
    label: "Follow Us",
  },
};

