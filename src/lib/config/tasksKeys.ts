import { ColumnId } from "@/types";
import { QueryKey } from "@tanstack/react-query";

export const taskKeys = {
  all: ["tasks"] as const,
  column: (column: ColumnId, search?: string): QueryKey =>
    ["tasks", "column", column, search ?? ""] as const,
};
