import type { Meta, StoryObj } from "@storybook/react"
import { IconComponentConfig } from "."

const meta = {
  title: "Components/IconComponent",
  component: IconComponentConfig.component,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Icon Component that renders predefined icons from react-icons library. Supports a curated set of Material Design and Bootstrap icons optimized for the Houzecheck design system. Perfect for Builder.io where icons can be specified by name.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: IconComponentConfig.storybook,
} satisfies Meta<typeof IconComponentConfig.component>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: IconComponentConfig.defaultContent,
}

export const ArrowForward: Story = {
  args: {
    name: "MdArrowForward",
    className: "size-6",
  },
}

export const CheckIcon: Story = {
  args: {
    name: "MdCheck",
    className: "size-6 text-blue-500",
  },
}

export const PlayIcon: Story = {
  args: {
    name: "MdPlayCircleOutline",
    className: "size-8 text-green-600",
  },
}

export const WithCustomSize: Story = {
  args: {
    name: "MdInfoOutline",
    size: 32,
    color: "red",
  },
}

export const CustomStrokeWidth: Story = {
  args: {
    name: "MdOutlineSearch",
    className: "size-10 text-yellow-500",
    strokeWidth: 3,
  },
}

export const WithFallback: Story = {
  args: {
    name: undefined,
    className: "size-6",
    fallback: <span className="text-gray-400">❓</span>,
  },
}

export const AllAvailableIcons: Story = {
  args: { name: "MdArrowForward" },
  render: () => (
    <div className="grid grid-cols-3 gap-6">
      <div className="flex flex-col items-center gap-2">
        <IconComponentConfig.component name="MdArrowForward" className="size-6" />
        <span className="text-xs">MdArrowForward</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <IconComponentConfig.component name="MdArrowBack" className="size-6" />
        <span className="text-xs">MdArrowBack</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <IconComponentConfig.component name="MdArrowOutward" className="size-6" />
        <span className="text-xs">MdArrowOutward</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <IconComponentConfig.component name="MdCheck" className="size-6" />
        <span className="text-xs">MdCheck</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <IconComponentConfig.component name="MdPlayCircleOutline" className="size-6" />
        <span className="text-xs">MdPlayCircleOutline</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <IconComponentConfig.component name="MdOutlineSearch" className="size-6" />
        <span className="text-xs">MdOutlineSearch</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <IconComponentConfig.component name="MdInfoOutline" className="size-6" />
        <span className="text-xs">MdInfoOutline</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <IconComponentConfig.component name="IoCloseSharp" className="size-6" />
        <span className="text-xs">IoCloseSharp</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <IconComponentConfig.component name="BsClock" className="size-6" />
        <span className="text-xs">BsClock</span>
      </div>
    </div>
  ),
}

export const DifferentSizes: Story = {
  args: { name: "MdCheck" },
  render: () => (
    <div className="flex items-center gap-4">
      <IconComponentConfig.component name="MdCheck" className="size-4" />
      <IconComponentConfig.component name="MdCheck" className="size-6" />
      <IconComponentConfig.component name="MdCheck" className="size-8" />
      <IconComponentConfig.component name="MdCheck" className="size-12" />
      <IconComponentConfig.component name="MdCheck" className="size-16" />
    </div>
  ),
}

export const DifferentColors: Story = {
  args: { name: "MdInfoOutline" },
  render: () => (
    <div className="flex items-center gap-4">
      <IconComponentConfig.component
        name="MdInfoOutline"
        className="size-8 text-red-500"
      />
      <IconComponentConfig.component
        name="MdInfoOutline"
        className="size-8 text-blue-500"
      />
      <IconComponentConfig.component
        name="MdInfoOutline"
        className="size-8 text-green-500"
      />
      <IconComponentConfig.component
        name="MdInfoOutline"
        className="size-8 text-yellow-500"
      />
      <IconComponentConfig.component
        name="MdInfoOutline"
        className="size-8 text-purple-500"
      />
    </div>
  ),
}

export const DifferentStrokeWidths: Story = {
  args: { name: "MdOutlineSearch" },
  render: () => (
    <div className="flex items-center gap-4">
      <div className="flex flex-col items-center gap-2">
        <IconComponentConfig.component
          name="MdOutlineSearch"
          className="size-12"
          strokeWidth={0.5}
        />
        <span className="text-xs">0.5</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <IconComponentConfig.component
          name="MdOutlineSearch"
          className="size-12"
          strokeWidth={1}
        />
        <span className="text-xs">1</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <IconComponentConfig.component
          name="MdOutlineSearch"
          className="size-12"
          strokeWidth={2}
        />
        <span className="text-xs">2</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <IconComponentConfig.component
          name="MdOutlineSearch"
          className="size-12"
          strokeWidth={3}
        />
        <span className="text-xs">3</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <IconComponentConfig.component
          name="MdOutlineSearch"
          className="size-12"
          strokeWidth={4}
        />
        <span className="text-xs">4</span>
      </div>
    </div>
  ),
}

export const ActionIcons: Story = {
  args: { name: "MdCheck" },
  render: () => (
    <div className="grid grid-cols-3 gap-6">
      <div className="flex flex-col items-center gap-2">
        <IconComponentConfig.component name="MdCheck" className="size-6" />
        <span className="text-xs">Check</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <IconComponentConfig.component name="MdPlayCircleOutline" className="size-6" />
        <span className="text-xs">Play</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <IconComponentConfig.component name="MdInfoOutline" className="size-6" />
        <span className="text-xs">Info</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <IconComponentConfig.component name="MdOutlineSearch" className="size-6" />
        <span className="text-xs">Search</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <IconComponentConfig.component name="IoCloseSharp" className="size-6" />
        <span className="text-xs">Close</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <IconComponentConfig.component name="BsClock" className="size-6" />
        <span className="text-xs">Clock</span>
      </div>
    </div>
  ),
}

export const NavigationIcons: Story = {
  args: { name: "MdArrowForward" },
  render: () => (
    <div className="grid grid-cols-3 gap-6">
      <div className="flex flex-col items-center gap-2">
        <IconComponentConfig.component name="MdArrowForward" className="size-6" />
        <span className="text-xs">Forward</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <IconComponentConfig.component name="MdArrowBack" className="size-6" />
        <span className="text-xs">Back</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <IconComponentConfig.component name="MdArrowOutward" className="size-6" />
        <span className="text-xs">External</span>
      </div>
    </div>
  ),
}
