import { z } from "zod";
import { FooterSchema } from "./schema";

// Derive types from schema
export type FooterContent = z.infer<typeof FooterSchema>;

// Export helper types for convenience
export type FooterBrand = FooterContent["brand"];
export type FooterOfficeHours = FooterContent["officeHours"];
export type ContactUs = FooterContent["contactUs"];
export type ContactUsOption = ContactUs["options"][number];
export type FooterLinkGroup = FooterContent["linkGroups"][number];
export type FooterSubGroup = FooterLinkGroup["subGroup"][number];
export type FooterLink = FooterSubGroup["links"][number];
export type Socials = FooterContent["socials"];
export type SocialHandle = Socials["handles"][number];
