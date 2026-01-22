/**
 * Builder.io Component Registration
 * Register all custom components that can be used in Builder.io editor
 */

import { Builder } from "@builder.io/react";
import { AboutUsHeroConfig } from "@/components/AboutUsHero";
import { NavbarConfig } from "@/components/Navbar";
import { FooterConfig } from "@/components/Footer";
import { AboutUsMarqueeConfig } from "@/components/AboutUsMarquee";
import { OurStoryConfig } from "@/components/OurStory";
import { HouzecheckExpertsConfig } from "@/components/HouzecheckExperts";
import { MeetPeopleConfig } from "@/components/MeetPeople";
import { ContactUsConfig } from "@/components/ContactUs";
import { TypographyConfig } from "@/components/Typography";
import { CustomButtonConfig } from "@/components/CustomButton";
import { IconComponentConfig } from "@/components/IconComponent";
import { ImageConfig } from "@/components/Image";

/**
 * Register all custom components with Builder.io
 * Each component uses its Config object which provides component, schema, and builder configuration
 */
export function registerComponents() {
  // Layout components
  Builder.registerComponent(NavbarConfig.component, NavbarConfig.builder);
  Builder.registerComponent(FooterConfig.component, FooterConfig.builder);
  
  // UI components
  Builder.registerComponent(TypographyConfig.component, TypographyConfig.builder);
  Builder.registerComponent(CustomButtonConfig.component, CustomButtonConfig.builder);
  Builder.registerComponent(IconComponentConfig.component, IconComponentConfig.builder);
  Builder.registerComponent(ImageConfig.component, ImageConfig.builder);
  
  // About Us Page components
  Builder.registerComponent(AboutUsHeroConfig.component, AboutUsHeroConfig.builder);
  Builder.registerComponent(AboutUsMarqueeConfig.component, AboutUsMarqueeConfig.builder);
  Builder.registerComponent(OurStoryConfig.component, OurStoryConfig.builder);
  Builder.registerComponent(HouzecheckExpertsConfig.component, HouzecheckExpertsConfig.builder);
  Builder.registerComponent(MeetPeopleConfig.component, MeetPeopleConfig.builder);
  Builder.registerComponent(ContactUsConfig.component, ContactUsConfig.builder);
}
