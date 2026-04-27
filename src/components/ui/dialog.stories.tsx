import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Button, buttonVariants } from "./button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./dialog"
import { cn } from "@/lib/utils"

const meta = {
  title: "OKAS/Modal",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta

export default meta

type Story = StoryObj

export const Default: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger className={cn(buttonVariants({ variant: "default" }))}>
        Open modal
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Save changes</DialogTitle>
          <DialogDescription>
            Your updates will be visible to everyone in this workspace. You can still edit
            this record later.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-2 sm:gap-0">
          <DialogClose className={cn(buttonVariants({ variant: "outline" }))}>
            Cancel
          </DialogClose>
          <Button type="button">Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}
