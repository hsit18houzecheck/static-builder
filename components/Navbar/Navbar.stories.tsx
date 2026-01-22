import type { Meta, StoryObj } from "@storybook/react";
import { NavbarConfig } from "./index";

const meta = {
  title: "Components/Navbar",
  component: NavbarConfig.component,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Main navigation component with responsive design, dropdown menus, and mobile support.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: NavbarConfig.storybook, // Auto-generated from schema
} satisfies Meta<typeof NavbarConfig.component>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: NavbarConfig.defaultContent,
};
