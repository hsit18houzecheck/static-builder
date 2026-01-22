import HouzecheckExpertsClient from "./Client";
import { getCMSData, CMS_KEYS } from "@/lib/cms";
import type { HouzecheckExpertsContent } from "./types";
import { DEFAULT_CONTENT } from "./constants";
import { HouzecheckExpertsSchema } from "./schema";
import { schemaToBuilderComponent, zodObjectToArgTypes } from "@/lib/componentSchema";

export default async function HouzecheckExperts() {
  let content = DEFAULT_CONTENT as HouzecheckExpertsContent;

  try {
    const cmsData = await getCMSData<HouzecheckExpertsContent>(
      CMS_KEYS.HOUZECHECK_EXPERTS_CONTENT
    );

    if (cmsData) {
      content = cmsData;
    }
  } catch (error) {
    console.error("Failed to fetch houzecheck experts content from cms:", error);
  }

  return (
    <HouzecheckExpertsClient
      eyebrow={content.eyebrow}
      title={content.title}
      teamTypes={content.teamTypes}
    />
  );
}

/**
 * Centralized configuration for HouzecheckExperts component
 */
export const HouzecheckExpertsConfig = {
  component: HouzecheckExpertsClient,
  schema: HouzecheckExpertsSchema,
  defaultContent: DEFAULT_CONTENT,
  builder: schemaToBuilderComponent({
    name: "HouzecheckExperts",
    schema: HouzecheckExpertsSchema,
    defaultContent: DEFAULT_CONTENT,
  }),
  storybook: zodObjectToArgTypes(HouzecheckExpertsSchema),
} as const;