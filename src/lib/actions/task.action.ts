"use server";

import {
  ColumnId,
  CreateTaskPayload,
  JsonServerV1Page,
  PaginatedResponse,
  Task,
} from "@/types";
import { BASE_URL, request } from "../config";

export async function getTasks(params: {
  column: ColumnId;
  page: number;
  limit: number;
  search?: string;
}): Promise<PaginatedResponse<Task>> {
  const queryParams: Record<string, string | number> = {
    column: params.column,

    _page: (params.page - 1) * params.limit,
    _per_page: params.limit,
  };

  const qs = new URLSearchParams(
    Object.entries(queryParams).reduce(
      (acc, [key, value]) => {
        acc[key] = String(value);
        return acc;
      },
      {} as Record<string, string>,
    ),
  );
  if (params?.search?.trim()) {
    qs.set("title:contains", params?.search?.trim());
  }
  const res = await fetch(`${BASE_URL}/tasks?${qs}`, {
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    throw new Error(`GET /tasks → ${res.status} ${res.statusText}`);
  }

  const raw = await res.json();
  const page = raw as JsonServerV1Page<Task>;

  return {
    data: page?.data,
    total: page?.items,
    page: params.page,
    limit: params.limit,
    hasMore: page.next !== null,
  };
}

export async function createTask(payload: CreateTaskPayload): Promise<Task> {
  const now = new Date().toISOString();
  return await request<Task>("/tasks", {
    method: "POST",
    body: JSON.stringify({ ...payload, createdAt: now, updatedAt: now }),
  });
}

export async function updateTask(
  id: string,
  payload: Partial<Omit<Task, "id" | "createdAt">>,
): Promise<Task> {
  return await request<Task>(`/tasks/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ ...payload, updatedAt: new Date().toISOString() }),
  });
}

export async function moveTask(id: string, column: ColumnId): Promise<Task> {
  return await updateTask(id, { column });
}

export async function deleteTask(id: string): Promise<void> {
  return await request<void>(`/tasks/${id}`, { method: "DELETE" });
}
