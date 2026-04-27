import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Label } from "./label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select"

const meta = {
  title: "OKAS/Select",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta

export default meta

type Story = StoryObj

export const Default: Story = {
  render: () => (
    <div className="w-full max-w-xs space-y-2">
      <Label id="story-select-label" htmlFor="story-select-trigger">
        Department
      </Label>
      <Select defaultValue="ops">
        <SelectTrigger id="story-select-trigger" aria-labelledby="story-select-label">
          <SelectValue placeholder="Choose a department" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="eng">Engineering</SelectItem>
          <SelectItem value="ops">Operations</SelectItem>
          <SelectItem value="fin">Finance</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
}

export const WithPlaceholder: Story = {
  render: () => (
    <div className="w-full max-w-xs space-y-2">
      <Label id="story-select-ph-label" htmlFor="story-select-ph-trigger">
        Priority
      </Label>
      <Select>
        <SelectTrigger id="story-select-ph-trigger" aria-labelledby="story-select-ph-label">
          <SelectValue placeholder="Select priority level" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="low">Low</SelectItem>
          <SelectItem value="med">Medium</SelectItem>
          <SelectItem value="high">High</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
}
