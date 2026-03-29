import { create } from "zustand";
import { KanbanStore, Task, ColumnId, TaskModalState } from "@/types";

const DEFAULT_MODAL: TaskModalState = {
  open: false,
  mode: "create",
  task: undefined,
  defaultColumn: undefined,
};

export const useTaskStore = create<KanbanStore>((set, get) => ({
  columnTotals: {} as Record<ColumnId, number>,

  setColumnTotal: (column: ColumnId, total: number) => {
    const current = get().columnTotals;
    if (current[column] === total) return;
    set({ columnTotals: { ...current, [column]: total } });
  },

  get totalTasks() {
    return Object.values(get().columnTotals).reduce((sum, n) => sum + n, 0);
  },

  taskModal: DEFAULT_MODAL,

  openCreateModal: (defaultColumn?: ColumnId) =>
    set({
      taskModal: {
        open: true,
        mode: "create",
        task: undefined,
        defaultColumn,
      },
    }),

  openEditModal: (task: Task) =>
    set({
      taskModal: {
        open: true,
        mode: "edit",
        task,
        defaultColumn: task.column,
      },
    }),

  closeModal: () => set({ taskModal: DEFAULT_MODAL }),
}));
