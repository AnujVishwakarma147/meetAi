"use client";

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  emptyMessage?: string;
  getRowLabel?: (row: TData) => string;
  onRowClick?: (row: TData) => void;
  onRowHover?: (row: TData) => void;
  showHeader?: boolean;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  emptyMessage = "No agents found.",
  getRowLabel,
  onRowClick,
  onRowHover,
  showHeader = false,
}: DataTableProps<TData, TValue>) {
  // TanStack Table owns its internal memoization and returns stable table APIs.
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-[0_20px_60px_-40px_rgba(124,45,18,.25)] **:data-[slot=table-container]:overflow-x-hidden dark:border-white/10 dark:bg-white/5">
      <Table className="table-fixed">
        <TableHeader
          className={
            showHeader ? "bg-zinc-50/80 dark:bg-white/3" : "sr-only"
          }
        >
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead className="px-5" key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                aria-label={getRowLabel?.(row.original)}
                className="group relative h-22 border-zinc-100 transition-colors hover:bg-orange-50/50 dark:border-white/8 dark:hover:bg-orange-400/5 data-[clickable=true]:cursor-pointer data-[clickable=true]:focus-visible:bg-orange-50/50 data-[clickable=true]:focus-visible:outline-none data-[clickable=true]:focus-visible:ring-2 data-[clickable=true]:focus-visible:ring-inset data-[clickable=true]:focus-visible:ring-emerald-500 dark:data-[clickable=true]:focus-visible:bg-orange-400/5"
                data-clickable={Boolean(onRowClick)}
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
                onClick={() => onRowClick?.(row.original)}
                onFocus={() => onRowHover?.(row.original)}
                onKeyDown={(event) => {
                  if (!onRowClick) {
                    return;
                  }

                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onRowClick(row.original);
                  }
                }}
                onMouseEnter={() => onRowHover?.(row.original)}
                role={onRowClick ? "link" : undefined}
                tabIndex={onRowClick ? 0 : undefined}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    className="px-3 first:min-w-0 last:w-28 sm:px-5 sm:last:w-40"
                    key={cell.id}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={columns.length}
                className="h-32 text-center text-zinc-500"
              >
                {emptyMessage}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
