import type { Meta, StoryObj } from "@storybook/react"
import { CustomButtonConfig } from "."

const meta = {
  title: "Components/CustomButton",
  component: CustomButtonConfig.component,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "CustomButton component from Houzecheck Design System. Supports Primary, Secondary, and Ghost variants with customizable icons and states.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: CustomButtonConfig.storybook,
} satisfies Meta<typeof CustomButtonConfig.component>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: CustomButtonConfig.defaultContent,
}

export const Primary: Story = {
  args: {
    label: "Get Started",
    variant: "primary",
  },
}

export const Secondary: Story = {
  args: {
    label: "Learn More",
    variant: "secondary",
  },
}

export const Ghost: Story = {
  args: {
    label: "Cancel",
    variant: "ghost",
  },
}

export const WithTrailingIcon: Story = {
  args: {
    label: "Continue",
    variant: "primary",
    trailingIcon: {
      name: "MdArrowForward",
      className: "size-5",
    },
  },
}

export const WithLeadingIcon: Story = {
  args: {
    label: "Check",
    variant: "primary",
    leadingIcon: {
      name: "MdCheck",
      className: "size-5",
    },
  },
}

export const WithBothIcons: Story = {
  args: {
    label: "Play Video",
    variant: "primary",
    leadingIcon: {
      name: "MdPlayCircleOutline",
      className: "size-5",
    },
    trailingIcon: {
      name: "MdArrowForward",
      className: "size-5",
    },
  },
}

export const IconOnly: Story = {
  args: {
    variant: "primary",
    showLabel: false,
    trailingIcon: {
      name: "MdArrowForward",
      className: "size-5",
      "aria-label": "Continue",
    },
  },
}

export const Disabled: Story = {
  args: {
    label: "Disabled Button",
    variant: "primary",
    disabled: true,
  },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex gap-4">
        <CustomButtonConfig.component variant="primary" label="Primary" />
        <CustomButtonConfig.component variant="secondary" label="Secondary" />
        <CustomButtonConfig.component variant="ghost" label="Ghost" />
      </div>
      <div className="flex gap-4">
        <CustomButtonConfig.component
          variant="primary"
          label="Primary"
          disabled
        />
        <CustomButtonConfig.component
          variant="secondary"
          label="Secondary"
          disabled
        />
        <CustomButtonConfig.component variant="ghost" label="Ghost" disabled />
      </div>
    </div>
  ),
}

export const DifferentIcons: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <CustomButtonConfig.component
        label="Check"
        leadingIcon={{ name: "MdCheck", className: "size-5" }}
      />
      <CustomButtonConfig.component
        label="Search"
        leadingIcon={{ name: "MdOutlineSearch", className: "size-5" }}
      />
      <CustomButtonConfig.component
        label="Play"
        leadingIcon={{ name: "MdPlayCircleOutline", className: "size-5" }}
      />
      <CustomButtonConfig.component
        label="Info"
        leadingIcon={{ name: "MdInfoOutline", className: "size-5" }}
      />
      <CustomButtonConfig.component
        label="Clock"
        leadingIcon={{ name: "BsClock", className: "size-5" }}
      />
      <CustomButtonConfig.component
        label="Close"
        leadingIcon={{ name: "IoCloseSharp", className: "size-5" }}
      />
      <CustomButtonConfig.component
        label="Forward"
        trailingIcon={{ name: "MdArrowForward", className: "size-5" }}
      />
      <CustomButtonConfig.component
        label="Back"
        trailingIcon={{ name: "MdArrowBack", className: "size-5" }}
      />
      <CustomButtonConfig.component
        label="External"
        trailingIcon={{ name: "MdArrowOutward", className: "size-5" }}
      />
    </div>
  ),
}

export const InteractiveDemo: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-8">
      <h3 className="text-xl font-bold">Primary Buttons</h3>
      <div className="flex gap-4">
        <CustomButtonConfig.component variant="primary" label="Default" />
        <CustomButtonConfig.component
          variant="primary"
          label="With Icon"
          trailingIcon={{ name: "MdArrowForward", className: "size-5" }}
        />
        <CustomButtonConfig.component
          variant="primary"
          label="Disabled"
          disabled
        />
      </div>

      <h3 className="text-xl font-bold">Secondary Buttons</h3>
      <div className="flex gap-4">
        <CustomButtonConfig.component variant="secondary" label="Default" />
        <CustomButtonConfig.component
          variant="secondary"
          label="With Icon"
          trailingIcon={{ name: "MdArrowForward", className: "size-5" }}
        />
        <CustomButtonConfig.component
          variant="secondary"
          label="Disabled"
          disabled
        />
      </div>

      <h3 className="text-xl font-bold">Ghost Buttons</h3>
      <div className="flex gap-4">
        <CustomButtonConfig.component variant="ghost" label="Default" />
        <CustomButtonConfig.component
          variant="ghost"
          label="With Icon"
          trailingIcon={{ name: "MdArrowForward", className: "size-5" }}
        />
        <CustomButtonConfig.component
          variant="ghost"
          label="Disabled"
          disabled
        />
      </div>
    </div>
  ),
}
