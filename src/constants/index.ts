import { Column, ColumnId } from "@/types";

export const COLUMNS: Column[] = [
  {
    id: "backlog",
    label: "Backlog",
    color: "#64748b",
    accent: "#94a3b8",
    icon: "📋",
  },
  {
    id: "in_progress",
    label: "In Progress",
    color: "#3b82f6",
    accent: "#60a5fa",
    icon: "⚡",
  },
  {
    id: "review",
    label: "Review",
    color: "#f59e0b",
    accent: "#fbbf24",
    icon: "🔍",
  },
  {
    id: "done",
    label: "Done",
    color: "#10b981",
    accent: "#34d399",
    icon: "✅",
  },
];

export const COLUMN_MAP = COLUMNS.reduce(
  (acc, col) => ({ ...acc, [col.id]: col }),
  {} as Record<ColumnId, Column>,
);

export const PAGE_SIZE = 10;

export const PRIORITY_COLORS = {
  low: { bg: "#dcfce7", text: "#166534", border: "#86efac" },
  medium: { bg: "#fef9c3", text: "#854d0e", border: "#fde047" },
  high: { bg: "#fee2e2", text: "#991b1b", border: "#fca5a5" },
} as const;
