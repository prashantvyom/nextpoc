"use client"

import * as React from "react"
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
} from "@tanstack/react-table"

import { cn } from "@/lib/utils"

type DataTableProps<TData, TValue> = {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  caption?: string
  "aria-label"?: string
  className?: string
}

export function DataTable<TData, TValue>({
  columns,
  data,
  caption,
  "aria-label": ariaLabel = "Data table",
  className,
}: DataTableProps<TData, TValue>) {
  // TanStack Table returns unstable function refs; React Compiler skips memoization for this hook.
  // eslint-disable-next-line react-hooks/incompatible-library -- useReactTable is the supported API
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <div className={cn("w-full overflow-x-auto rounded-lg border border-border", className)}>
      <table
        className="w-full min-w-[20rem] caption-bottom border-collapse text-sm"
        aria-label={ariaLabel}
        role="table"
      >
        {caption ? (
          <caption className="mb-2 px-4 pt-3 text-left text-sm text-muted-foreground">
            {caption}
          </caption>
        ) : null}
        <thead className="border-b border-border bg-muted/50">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  scope="col"
                  className="h-12 px-4 text-left align-middle text-xs font-semibold uppercase tracking-wide text-foreground"
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="h-16 px-4 text-center text-muted-foreground"
              >
                No rows to display.
              </td>
            </tr>
          ) : (
            table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className="border-b border-border last:border-0 transition-colors hover:bg-muted/40"
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-4 py-3 align-middle text-foreground">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
