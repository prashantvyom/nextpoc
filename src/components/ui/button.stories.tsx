import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Button } from "./button"

const meta = {
  title: "OKAS/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    children: "Button label",
    type: "button",
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { variant: "default" },
}

export const Outline: Story = {
  args: { variant: "outline" },
}

export const Secondary: Story = {
  args: { variant: "secondary" },
}

export const Ghost: Story = {
  args: { variant: "ghost" },
}

export const Destructive: Story = {
  args: { variant: "destructive", children: "Delete item" },
}

export const Link: Story = {
  args: { variant: "link", children: "View documentation" },
}

export const Disabled: Story = {
  args: { disabled: true },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button type="button" size="xs">
        Extra small
      </Button>
      <Button type="button" size="sm">
        Small
      </Button>
      <Button type="button" size="default">
        Default
      </Button>
      <Button type="button" size="lg">
        Large
      </Button>
    </div>
  ),
}
