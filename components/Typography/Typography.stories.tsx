import type { Meta, StoryObj } from "@storybook/react"
import Typography, { TypographyConfig } from "."

const meta = {
  title: "Components/Typography",
  component: TypographyConfig.component,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A single, reusable Typography component for all typography needs. Use the `variant` prop to apply different styles. Responsive by default with mobile-first approach.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: TypographyConfig.storybook,
} satisfies Meta<typeof TypographyConfig.component>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: TypographyConfig.defaultContent,
}

export const Heading1: Story = {
  args: {
    variant: "h1",
    children: "The quick brown fox jumps over the lazy dog",
  },
}

export const Heading2: Story = {
  args: {
    variant: "h2",
    children: "The quick brown fox jumps over the lazy dog",
  },
}

export const Heading3: Story = {
  args: {
    variant: "h3",
    children: "The quick brown fox jumps over the lazy dog",
  },
}

export const LeadText: Story = {
  args: {
    variant: "lead",
    children:
      "A modal dialog that interrupts the user with important content and expects a response.",
  },
}

export const MutedText: Story = {
  args: {
    variant: "muted",
    children: "Last updated: January 15, 2026",
  },
}

export const Quote: Story = {
  args: {
    variant: "blockquote",
    children: '"After all this time?" — "Always."',
  },
}

export const AllHeadings: Story = {
  render: () => (
    <div className="space-y-4">
      <Typography variant="h1">Heading 1 - The quick brown fox</Typography>
      <Typography variant="h2">Heading 2 - The quick brown fox</Typography>
      <Typography variant="h3">Heading 3 - The quick brown fox</Typography>
      <Typography variant="h4">Heading 4 - The quick brown fox</Typography>
      <Typography variant="h5">Heading 5 - The quick brown fox</Typography>
      <Typography variant="h6">Heading 6 - The quick brown fox</Typography>
    </div>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-6 max-w-3xl">
      <div>
        <Typography variant="h1">Heading 1</Typography>
        <Typography variant="h2">Heading 2</Typography>
        <Typography variant="h3">Heading 3</Typography>
        <Typography variant="h4">Heading 4</Typography>
        <Typography variant="h5">Heading 5</Typography>
        <Typography variant="h6">Heading 6</Typography>
      </div>

      <div className="border-t pt-6">
        <Typography variant="lead">
          Lead text - A modal dialog that interrupts the user with important
          content and expects a response.
        </Typography>
      </div>

      <div className="border-t pt-6">
        <Typography variant="p">
          Paragraph - The quick brown fox jumps over the lazy dog. This is a
          standard paragraph with normal styling.
        </Typography>
      </div>

      <div className="border-t pt-6">
        <Typography variant="large">Large text - Emphasized content that stands out</Typography>
      </div>

      <div className="border-t pt-6">
        <Typography variant="small">Small text - Fine print or secondary information</Typography>
      </div>

      <div className="border-t pt-6">
        <Typography variant="muted">Muted text - Less important information</Typography>
      </div>

      <div className="border-t pt-6">
        <Typography variant="blockquote">
          &quot;After all this time?&quot; — &quot;Always.&quot; This is a blockquote.
        </Typography>
      </div>

      <div className="border-t pt-6">
        <Typography variant="p">
          You can use <Typography variant="code" as="code">inline code</Typography> within paragraphs.
        </Typography>
      </div>
    </div>
  ),
}

export const BlogPostExample: Story = {
  render: () => (
    <article className="max-w-4xl mx-auto space-y-4">
      <header className="mb-8">
        <Typography variant="h1" className="mb-4">
          How to Build Better Components in React
        </Typography>
        <div className="flex items-center gap-4">
          <Typography variant="muted">By John Doe</Typography>
          <Typography variant="muted">·</Typography>
          <Typography variant="muted">January 15, 2026</Typography>
          <Typography variant="muted">·</Typography>
          <Typography variant="muted">5 min read</Typography>
        </div>
      </header>

      <Typography variant="lead">
        Component composition is one of React&apos;s most powerful features. In this
        article, we&apos;ll explore best practices for building reusable, maintainable
        components.
      </Typography>

      <Typography variant="h2">Understanding Component Composition</Typography>
      <Typography variant="p">
        Component composition allows you to build complex UIs from simple,
        reusable pieces. Instead of building monolithic components, you can create
        small, focused components that work together.
      </Typography>

      <Typography variant="p">
        For example, instead of using <Typography variant="code" as="code">className=&quot;text-xl font-bold&quot;</Typography>,
        you can use our <Typography variant="code" as="code">&lt;Typography variant=&quot;h2&quot;&gt;</Typography> component for
        consistent styling.
      </Typography>

      <Typography variant="h3">Best Practices</Typography>
      <Typography variant="p">
        Each component should do one thing well. If a component is getting too
        complex, consider breaking it down into smaller pieces.
      </Typography>

      <Typography variant="blockquote">
        &quot;Any application that can be written in JavaScript, will eventually be
        written in JavaScript.&quot; - Jeff Atwood
      </Typography>

      <footer className="mt-12 pt-8 border-t">
        <Typography variant="small">
          This article is part of our React best practices series.
        </Typography>
      </footer>
    </article>
  ),
}

export const CustomStyling: Story = {
  render: () => (
    <div className="space-y-4">
      <Typography variant="h1" className="text-blue-600">
        Custom colored heading
      </Typography>
      <Typography variant="p" className="text-red-500 font-bold">
        Paragraph with custom text color and weight
      </Typography>
      <Typography variant="h3" className="text-green-600 underline">
        Typography with custom classes
      </Typography>
    </div>
  ),
}

export const ResponsiveExample: Story = {
  render: () => (
    <div className="space-y-4">
      <Typography variant="h1">
        Responsive Heading (automatically adjusts from mobile to desktop)
      </Typography>
      <Typography variant="p">
        This paragraph automatically adjusts its size based on screen size for
        optimal readability. Resize your browser to see it change at the md:
        breakpoint (768px).
      </Typography>
      <Typography variant="display" className="mt-8">
        Display Text Example
      </Typography>
      <Typography variant="small" className="text-gray-500">
        All variants are responsive by default using mobile-first approach
      </Typography>
    </div>
  ),
}

/**
 * 📱 → 💻 Houzecheck Design System - Full Responsive Showcase
 * Resize your browser to see all typography scale from mobile (base) to desktop (md: 768px+)
 */
export const HouzecheckDesignSystem: Story = {
  render: () => (
    <div className="flex flex-col gap-12 max-w-6xl mx-auto">
      {/* Info Banner */}
      <div className="p-6 bg-blue-50 rounded-lg border-2 border-blue-200">
        <h3 className="text-lg font-bold text-blue-900 mb-2">
          💡 Responsive Typography Showcase
        </h3>
        <p className="text-sm text-blue-800 mb-2">
          <strong>Resize your browser</strong> to see typography scale from mobile to desktop (768px breakpoint)
        </p>
        <p className="text-xs text-blue-700">
          ✓ Mobile styles are base (default) • ✓ Desktop styles use md: prefix • ✓ Mobile-first approach
        </p>
      </div>

      {/* Headers Section */}
      <section className="space-y-8">
        <div className="border-b-2 pb-2">
          <h2 className="text-2xl font-bold text-gray-900">Headers</h2>
          <p className="text-sm text-gray-600">FreightDisp Pro • Responsive Sizes</p>
        </div>
        
        <div className="space-y-8">
          <div className="p-4 bg-gray-50 rounded-lg">
            <TypographyConfig.component variant="overline">
              OVERLINE: EYEBROW TEXT
            </TypographyConfig.component>
            <div className="mt-3 text-xs text-gray-600 font-mono">
              <span className="inline-block px-2 py-1 bg-blue-100 rounded mr-2">Mobile: 8px/10px</span>
              <span className="inline-block px-2 py-1 bg-green-100 rounded">Desktop: 10px/12px</span>
            </div>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <TypographyConfig.component variant="display">
              Display: Working with us you will not get nonsense.
            </TypographyConfig.component>
            <div className="mt-3 text-xs text-gray-600 font-mono">
              <span className="inline-block px-2 py-1 bg-blue-100 rounded mr-2">Mobile: 48px/56px</span>
              <span className="inline-block px-2 py-1 bg-green-100 rounded">Desktop: 80px/88px</span>
            </div>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <TypographyConfig.component variant="h1">
              H1: Get Quality RICS Surveys. Delivered Fast.
            </TypographyConfig.component>
            <div className="mt-3 text-xs text-gray-600 font-mono">
              <span className="inline-block px-2 py-1 bg-blue-100 rounded mr-2">Mobile: 36px/40px</span>
              <span className="inline-block px-2 py-1 bg-green-100 rounded">Desktop: 56px/60px</span>
            </div>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <TypographyConfig.component variant="h2">
              H2: RICS Level 2 Homebuyer Survey
            </TypographyConfig.component>
            <div className="mt-3 text-xs text-gray-600 font-mono">
              <span className="inline-block px-2 py-1 bg-blue-100 rounded mr-2">Mobile: 28px/32px</span>
              <span className="inline-block px-2 py-1 bg-green-100 rounded">Desktop: 40px/44px</span>
            </div>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <TypographyConfig.component variant="h3">
              H3: Get a 10% online discount
            </TypographyConfig.component>
            <div className="mt-3 text-xs text-gray-600 font-mono">
              <span className="inline-block px-2 py-1 bg-blue-100 rounded mr-2">Mobile: 24px/28px</span>
              <span className="inline-block px-2 py-1 bg-green-100 rounded">Desktop: 32px/36px</span>
            </div>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <TypographyConfig.component variant="h4">
              H4: Our mission is to make home surveys faster, cheaper, better!
            </TypographyConfig.component>
            <div className="mt-3 text-xs text-gray-600 font-mono">
              <span className="inline-block px-2 py-1 bg-blue-100 rounded mr-2">Mobile: 18px/22px</span>
              <span className="inline-block px-2 py-1 bg-green-100 rounded">Desktop: 24px/28px</span>
            </div>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <TypographyConfig.component variant="h5">
              H5: Excellent service from the first enquiry
            </TypographyConfig.component>
            <div className="mt-3 text-xs text-gray-600 font-mono">
              <span className="inline-block px-2 py-1 bg-blue-100 rounded mr-2">Mobile: 18px/20px</span>
              <span className="inline-block px-2 py-1 bg-green-100 rounded">Desktop: 20px/24px</span>
            </div>
          </div>
        </div>
      </section>

      {/* Subheaders Section */}
      <section className="space-y-6">
        <div className="border-b-2 pb-2">
          <h2 className="text-2xl font-bold text-gray-900">Subheaders</h2>
          <p className="text-sm text-gray-600">Open Sauce One • Responsive</p>
        </div>
        
        <div className="p-4 bg-gray-50 rounded-lg">
          <TypographyConfig.component variant="s1">
            S1: Since 2018, we have helped thousands of delighted customers. We have developed state of the art technology and have built a great customer-centric, passionate team.
          </TypographyConfig.component>
          <div className="mt-3 text-xs text-gray-600 font-mono">
            <span className="inline-block px-2 py-1 bg-blue-100 rounded mr-2">Mobile: 16px/24px</span>
            <span className="inline-block px-2 py-1 bg-green-100 rounded">Desktop: 18px/28px</span>
          </div>
        </div>
      </section>

      {/* Paragraphs Section */}
      <section className="space-y-6">
        <div className="border-b-2 pb-2">
          <h2 className="text-2xl font-bold text-gray-900">Paragraphs</h2>
          <p className="text-sm text-gray-600">Open Sauce One • Responsive</p>
        </div>
        
        <div className="space-y-6">
          <div className="p-4 bg-gray-50 rounded-lg">
            <TypographyConfig.component variant="p">
              Back in 2017, our CEO Amit Bansal nearly lost his dream home due to the delays in getting a home survey report. As an established business entrepreneur and technology expert, Amit was very frustrated by his experience and by the state of technology used in the property sector at that time.
            </TypographyConfig.component>
            <div className="mt-3 text-xs text-gray-600 font-mono">
              <span className="inline-block px-2 py-1 bg-blue-100 rounded mr-2">Mobile: 14px/28px</span>
              <span className="inline-block px-2 py-1 bg-green-100 rounded">Desktop: 16px/28px</span>
            </div>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <TypographyConfig.component variant="caption">
              We are a young, vibrant company with a strong team culture and ambitious growth plans.
            </TypographyConfig.component>
            <div className="mt-3 text-xs text-gray-600 font-mono">
              <span className="inline-block px-2 py-1 bg-purple-100 rounded">Mobile & Desktop: 12px/20px</span>
            </div>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <TypographyConfig.component variant="link" as="a" href="#" className="cursor-pointer">
              Paragraph Link - Learn more about our story
            </TypographyConfig.component>
            <div className="mt-3 text-xs text-gray-600 font-mono">
              <span className="inline-block px-2 py-1 bg-blue-100 rounded mr-2">Mobile: 14px/28px</span>
              <span className="inline-block px-2 py-1 bg-green-100 rounded">Desktop: 16px/28px</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactions Section */}
      <section className="space-y-6">
        <div className="border-b-2 pb-2">
          <h2 className="text-2xl font-bold text-gray-900">Interactions</h2>
          <p className="text-sm text-gray-600">Open Sauce One • Buttons, Tags, Inputs</p>
        </div>
        
        <div className="space-y-6">
          <div className="p-4 bg-gray-50 rounded-lg flex items-center justify-between">
            <div className="text-xs text-gray-600 font-mono">
              <span className="inline-block px-2 py-1 bg-blue-100 rounded mr-2">Mobile: 12px/16px</span>
              <span className="inline-block px-2 py-1 bg-green-100 rounded">Desktop: 14px/18px</span>
            </div>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg flex items-center justify-between">
            <div className="text-xs text-gray-600 font-mono">
              <span className="inline-block px-2 py-1 bg-blue-100 rounded mr-2">Mobile: 12px/16px</span>
              <span className="inline-block px-2 py-1 bg-green-100 rounded">Desktop: 14px/18px</span>
            </div>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg flex items-center justify-between">
            <span className="px-3 py-1.5 bg-gray-200 rounded">
              <TypographyConfig.component variant="tag" as="span">
                TAG LABEL
              </TypographyConfig.component>
            </span>
            <div className="text-xs text-gray-600 font-mono">
              <span className="inline-block px-2 py-1 bg-blue-100 rounded mr-2">Mobile: 10px/12px</span>
              <span className="inline-block px-2 py-1 bg-green-100 rounded">Desktop: 12px/14px</span>
            </div>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="mb-2">
              <TypographyConfig.component variant="inputLabel" as="label" htmlFor="demo-input">
                Input Label
              </TypographyConfig.component>
            </div>
            <div className="mt-3 text-xs text-gray-600 font-mono">
              <span className="inline-block px-2 py-1 bg-blue-100 rounded mr-2">Mobile: 12px/12px</span>
              <span className="inline-block px-2 py-1 bg-green-100 rounded">Desktop: 14px/14px</span>
            </div>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="border border-gray-300 rounded-lg p-4 bg-white">
              <TypographyConfig.component variant="inputText">
                Input text that can also sometimes be multilined for extended text fields
              </TypographyConfig.component>
            </div>
            <div className="mt-3 text-xs text-gray-600 font-mono">
              <span className="inline-block px-2 py-1 bg-blue-100 rounded mr-2">Mobile: 14px/24px</span>
              <span className="inline-block px-2 py-1 bg-green-100 rounded">Desktop: 16px/24px</span>
            </div>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <TypographyConfig.component variant="helperText">
              Helper text goes here and it can also be multilined for those slightly longer helper text moments.
            </TypographyConfig.component>
            <div className="mt-3 text-xs text-gray-600 font-mono">
              <span className="inline-block px-2 py-1 bg-blue-100 rounded mr-2">Mobile: 12px/18px</span>
              <span className="inline-block px-2 py-1 bg-green-100 rounded">Desktop: 14px/20px</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Info */}
      <div className="p-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border-2 border-yellow-200">
        <h3 className="text-lg font-bold text-gray-900 mb-2">
          ✨ Fully Responsive Design System
        </h3>
        <p className="text-sm text-gray-700 mb-2">
          All typography variants automatically scale from mobile to desktop using Tailwind&apos;s responsive prefixes.
        </p>
        <p className="text-xs text-gray-600">
          📖 See <code className="px-2 py-0.5 bg-white rounded border">components/Typography/DESIGN_SYSTEM.md</code> for complete specifications
        </p>
      </div>
    </div>
  ),
  parameters: {
    layout: "padded",
    viewport: {
      defaultViewport: "responsive",
    },
  },
}
