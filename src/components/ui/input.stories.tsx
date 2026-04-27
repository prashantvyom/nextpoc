import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Input } from "./input"
import { Label } from "./label"

const meta = {
  title: "OKAS/Input",
  component: Input,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm space-y-2">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <>
      <Label htmlFor="story-input-default">Email address</Label>
      <Input id="story-input-default" autoComplete="email" {...args} />
    </>
  ),
  args: {
    type: "email",
    name: "email",
    placeholder: "name@company.com",
  },
}

export const WithError: Story = {
  render: (args) => (
    <>
      <Label htmlFor="story-input-err">Password</Label>
      <Input
        id="story-input-err"
        aria-invalid
        aria-describedby="story-input-err-msg"
        {...args}
      />
      <p id="story-input-err-msg" className="text-sm text-destructive" role="alert">
        Password must be at least 12 characters.
      </p>
    </>
  ),
  args: {
    type: "password",
    name: "password",
    placeholder: "Enter password",
  },
}

export const Disabled: Story = {
  render: (args) => (
    <>
      <Label htmlFor="story-input-dis">Read-only field</Label>
      <Input id="story-input-dis" {...args} />
    </>
  ),
  args: {
    disabled: true,
    defaultValue: "Cannot edit this value",
  },
}
