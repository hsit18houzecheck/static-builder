import type { Meta, StoryObj } from "@storybook/react"
import { ImageConfig } from "."

const meta = {
  title: "Components/Image",
  component: ImageConfig.component,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Image component that wraps Next.js Image with all optimization features. Supports responsive images, lazy loading, blur placeholders, quality control, and all Next.js Image props. Perfect for Builder.io integration.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: ImageConfig.storybook,
} satisfies Meta<typeof ImageConfig.component>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: ImageConfig.defaultContent,
}

export const BasicImage: Story = {
  args: {
    src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800",
    alt: "Beautiful landscape",
    width: 800,
    height: 600,
  },
}

export const ResponsiveImage: Story = {
  args: {
    src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1200",
    alt: "Responsive landscape",
    width: 1200,
    height: 800,
    sizes: "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
    className: "rounded-lg",
  },
}

export const FillContainer: Story = {
  args: ImageConfig.defaultContent,
  render: () => (
    <div className="relative w-full h-96">
      <ImageConfig.component
        src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1200"
        alt="Fill container example"
        fill
        className="object-cover rounded-lg"
        sizes="100vw"
      />
    </div>
  ),
  parameters: {
    layout: "padded",
  },
}

export const WithPriority: Story = {
  args: {
    src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800",
    alt: "Priority loaded image",
    width: 800,
    height: 600,
    priority: true,
    className: "rounded-lg",
  },
}

export const DifferentObjectFit: Story = {
  args: ImageConfig.defaultContent,
  render: () => (
    <div className="grid grid-cols-3 gap-4">
      <div className="flex flex-col gap-2">
        <h4 className="text-sm font-semibold">Cover</h4>
        <div className="relative w-48 h-32">
          <ImageConfig.component
            src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=300"
            alt="Object cover"
            fill
            className="object-cover rounded"
            sizes="192px"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <h4 className="text-sm font-semibold">Contain</h4>
        <div className="relative w-48 h-32 bg-gray-100 rounded">
          <ImageConfig.component
            src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=300"
            alt="Object contain"
            fill
            className="object-contain rounded"
            sizes="192px"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <h4 className="text-sm font-semibold">Fill</h4>
        <div className="relative w-48 h-32">
          <ImageConfig.component
            src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=300"
            alt="Object fill"
            fill
            className="object-fill rounded"
            sizes="192px"
          />
        </div>
      </div>
    </div>
  ),
}

export const DifferentSizes: Story = {
  args: ImageConfig.defaultContent,
  render: () => (
    <div className="flex flex-wrap items-end gap-4">
      <div className="flex flex-col gap-2">
        <span className="text-xs text-gray-500">Small (200x150)</span>
        <ImageConfig.component
          src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=200"
          alt="Small image"
          width={200}
          height={150}
          className="rounded"
        />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs text-gray-500">Medium (400x300)</span>
        <ImageConfig.component
          src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400"
          alt="Medium image"
          width={400}
          height={300}
          className="rounded"
        />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs text-gray-500">Large (800x600)</span>
        <ImageConfig.component
          src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800"
          alt="Large image"
          width={800}
          height={600}
          className="rounded"
        />
      </div>
    </div>
  ),
  parameters: {
    layout: "padded",
  },
}

export const RoundedAndStyled: Story = {
  args: ImageConfig.defaultContent,
  render: () => (
    <div className="flex flex-wrap gap-4">
      <ImageConfig.component
        src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=300"
        alt="Rounded image"
        width={300}
        height={300}
        className="rounded-lg"
      />
      <ImageConfig.component
        src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=300"
        alt="Circle image"
        width={300}
        height={300}
        className="rounded-full"
      />
      <ImageConfig.component
        src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=300"
        alt="Shadow image"
        width={300}
        height={300}
        className="rounded-lg shadow-lg"
      />
    </div>
  ),
}

export const QualityComparison: Story = {
  args: ImageConfig.defaultContent,
  render: () => (
    <div className="grid grid-cols-3 gap-4">
      <div className="flex flex-col gap-2">
        <h4 className="text-sm font-semibold">Quality: 25</h4>
        <ImageConfig.component
          src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400"
          alt="Low quality"
          width={400}
          height={300}
          quality={25}
          className="rounded"
        />
      </div>
      <div className="flex flex-col gap-2">
        <h4 className="text-sm font-semibold">Quality: 75 (default)</h4>
        <ImageConfig.component
          src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400"
          alt="Default quality"
          width={400}
          height={300}
          quality={75}
          className="rounded"
        />
      </div>
      <div className="flex flex-col gap-2">
        <h4 className="text-sm font-semibold">Quality: 100</h4>
        <ImageConfig.component
          src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400"
          alt="High quality"
          width={400}
          height={300}
          quality={100}
          className="rounded"
        />
      </div>
    </div>
  ),
  parameters: {
    layout: "padded",
  },
}
