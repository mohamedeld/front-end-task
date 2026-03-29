export type ColumnId = "backlog" | "in_progress" | "review" | "done";

export interface Column {
  id: ColumnId;
  label: string;
  color: string;
  accent: string;
  icon: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  column: ColumnId;
  priority: "low" | "medium" | "high";
  createdAt: string;
  updatedAt: string;
  tags?: string[];
}

export type CreateTaskPayload = Omit<Task, "id" | "createdAt" | "updatedAt">;
export type UpdateTaskPayload = Partial<Omit<Task, "id" | "createdAt">> & {
  id: string;
};

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export interface TaskFilters {
  search?: string;
  column?: ColumnId;
  priority?: Task["priority"];
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface TaskModalState {
  open: boolean;
  mode: "create" | "edit";
  task?: Task;
  defaultColumn?: ColumnId;
}

export interface KanbanStore {
  columnTotals: Record<ColumnId, number>;
  setColumnTotal: (column: ColumnId, total: number) => void;

  readonly totalTasks: number;
  taskModal: TaskModalState;
  openCreateModal: (defaultColumn?: ColumnId) => void;
  openEditModal: (task: Task) => void;
  closeModal: () => void;
}

export interface JsonServerV1Page<T> {
  first: number;
  prev: number | null;
  next: number | null;
  last: number;
  pages: number;
  items: number;
  data: T[];
}

export type ModalState = {
  title: string;
  description: string;
  column: string;
  priority: Task["priority"];
  tags: string[];
  tagInput: string;
  errors: Record<string, string>;
};
