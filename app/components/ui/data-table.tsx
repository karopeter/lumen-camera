"use client";
import { tableFeatures, useTable, type ColumnDef, type RowData } from "@tanstack/react-table";
import { cn } from "@/lib/cn";

const features = tableFeatures({
  columnMeta: {} as { className?: string },
});

export type Column<T extends RowData> = ColumnDef<typeof features, T>;

type DataTableProps<T extends RowData> = {
    columns: Column<T>[];
    data: T[];
    emptyMessage?: string;
    className?: string;
    tableClassName?: string;
};

export function DataTable<T extends RowData>({
  columns, data, emptyMessage = "No results.", className, tableClassName,
}: DataTableProps<T>) {
    const table = useTable({ features, columns, data });
    const rows = table.getRowModel().rows;


    return (
      <div
       className={cn(
        "overflow-x-auto rounded-2xl bg-gradient-to-br from-orange-50/60 to-surface shadow-sm ring-1 ring-line dark:from-surface dark:to-surface",
        className,
       )}
      >
       <table className={cn("w-full min-w-[560px] text-left text-sm", tableClassName)}>
        <thead className="border-b border-line bg-surface-2/60 text-xs uppercase tracking-wide text-muted">
          {table.getHeaderGroups().map((group) => (
            <tr key={group.id}>
              {group.headers.map((header) => (
                <th key={header.id} className={cn("p-4", header.column.columnDef.meta?.className)}>
                  {header.isPlaceholder ? null : <table.FlexRender header={header} />}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="divide-y divide-line">
          {rows.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="p-8 text-center text-muted">{emptyMessage}</td>
            </tr>
          )}
          {rows.map((row) => (
            <tr key={row.id} className="transition hover:bg-orange-500/5">
              {row.getAllCells().map((cell) => (
                <td key={cell.id} className={cn("p-4", cell.column.columnDef.meta?.className)}>
                  <table.FlexRender cell={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    )
}