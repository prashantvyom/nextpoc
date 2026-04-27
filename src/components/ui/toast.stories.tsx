import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Button } from "./button"
import { ToastProvider, useToast } from "./toast"

function ToastDemo() {
  const { toast } = useToast()
  return (
    <div className="flex flex-wrap gap-3">
      <Button
        type="button"
        onClick={() =>
          toast({
            title: "Invitation sent",
            description: "Teammates will receive an email with a link to join.",
          })
        }
      >
        Show toast
      </Button>
      <Button
        type="button"
        variant="destructive"
        onClick={() =>
          toast({
            variant: "destructive",
            title: "Payment failed",
            description: "Check your card details and try again.",
          })
        }
      >
        Show error toast
      </Button>
    </div>
  )
}

const meta = {
  title: "OKAS/Toast",
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <ToastProvider>
        <Story />
      </ToastProvider>
    ),
  ],
} satisfies Meta

export default meta

type Story = StoryObj

export const Default: Story = {
  render: () => <ToastDemo />,
}
