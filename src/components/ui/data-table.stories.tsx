import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ColumnDef } from "@tanstack/react-table"

import { DataTable } from "./data-table"

type Row = {
  id: string
  name: string
  role: string
  status: string
}

const sample: Row[] = [
  { id: "1", name: "Avery Brooks", role: "Administrator", status: "Active" },
  { id: "2", name: "Jordan Lee", role: "Analyst", status: "Active" },
  { id: "3", name: "Sam Rivera", role: "Viewer", status: "Invited" },
]

const columns: ColumnDef<Row>[] = [
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ getValue }) => <span className="font-medium">{String(getValue())}</span>,
  },
  { accessorKey: "role", header: "Role" },
  { accessorKey: "status", header: "Status" },
]

const meta = {
  title: "OKAS/DataTable",
  tags: ["autodocs"],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="max-w-3xl">
      <DataTable<Row, unknown>
        columns={columns}
        data={sample}
        caption="Team members with access to this workspace."
        aria-label="Team members"
      />
    </div>
  ),
}

export const Empty: Story = {
  render: () => (
    <div className="max-w-3xl">
      <DataTable<Row, unknown>
        columns={columns}
        data={[]}
        aria-label="Empty data table example"
      />
    </div>
  ),
}
