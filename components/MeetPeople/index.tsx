import MeetPeopleClient from "./Client";
import { getCMSData, CMS_KEYS } from "@/lib/cms";
import type { MeetPeopleContent } from "./types";
import { DEFAULT_MEET_PEOPLE_CONTENT } from "./constants";
import { MeetPeopleSchema } from "./schema";
import { schemaToBuilderComponent, zodObjectToArgTypes } from "@/lib/componentSchema";

export default MeetPeopleClient;

/**
 * Centralized configuration for MeetPeople component
 */
export const MeetPeopleConfig = {
  component: MeetPeopleClient,
  schema: MeetPeopleSchema,
  defaultContent: DEFAULT_MEET_PEOPLE_CONTENT,
  builder: schemaToBuilderComponent({
    name: "MeetPeople",
    schema: MeetPeopleSchema,
    defaultContent: DEFAULT_MEET_PEOPLE_CONTENT,
  }),
  storybook: zodObjectToArgTypes(MeetPeopleSchema),
} as const;
