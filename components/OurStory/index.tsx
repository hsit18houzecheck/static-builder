import OurStoryClient from "./Client";
import { getCMSData, CMS_KEYS } from "@/lib/cms";
import type { OurStoryContent } from "./types";
import { DEFAULT_CONTENT } from "./constants";
import { OurStorySchema } from "./schema";
import { schemaToBuilderComponent, zodObjectToArgTypes } from "@/lib/componentSchema";

export default async function OurStory() {
  let content = DEFAULT_CONTENT as OurStoryContent;

  try {
    const cmsData = await getCMSData<OurStoryContent>(
      CMS_KEYS.OUR_STORY_CONTENT
    );
    if (cmsData) {
      content = cmsData;
    }
  } catch (error) {
    console.error("Failed to fetch our story content from cms:", error);
  }

  return (
    <OurStoryClient
      eyebrow={content.eyebrow}
      title={content.title}
      cards={content.cards}
    />
  );
}

/**
 * Centralized configuration for OurStory component
 */
export const OurStoryConfig = {
  component: OurStoryClient,
  schema: OurStorySchema,
  defaultContent: DEFAULT_CONTENT,
  builder: schemaToBuilderComponent({
    name: "OurStory",
    schema: OurStorySchema,
    defaultContent: DEFAULT_CONTENT,
  }),
  storybook: zodObjectToArgTypes(OurStorySchema),
} as const;
