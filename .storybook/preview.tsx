import type { Preview } from "@storybook/nextjs-vite"
import React from "react"

import "../src/app/globals.css"

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: "okas",
      values: [
        { name: "okas", value: "#ffffff" },
        { name: "okas-dark", value: "#0d1628" },
      ],
    },
    a11y: {
      test: "todo",
      config: {
        rules: [{ id: "color-contrast", enabled: true }],
      },
    },
  },
  decorators: [
    (Story, context) => {
      const bg = context.globals?.backgrounds?.value
      const isDark = bg === "#0d1628"
      return (
        <div className={isDark ? "dark" : ""} lang="en">
          <div className="min-h-[140px] bg-background p-8 font-sans text-base text-foreground antialiased">
            <Story />
          </div>
        </div>
      )
    },
  ],
}

export default preview
