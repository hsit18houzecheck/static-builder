import type { Meta, StoryObj } from "@storybook/react";
import { FooterConfig } from "./index";

const meta = {
  title: "Components/Footer",
  component: FooterConfig.component,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Footer component with links, contact info, and social media handles.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: FooterConfig.storybook, // Auto-generated from schema
} satisfies Meta<typeof FooterConfig.component>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: FooterConfig.defaultContent,
};
