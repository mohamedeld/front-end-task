"use client";

import {
  useMutation,
  useQueryClient,
  InfiniteData,
} from "@tanstack/react-query";
import { ColumnId, PaginatedResponse, Task } from "@/types";
import { Actions } from "@/lib/actions";
import { taskKeys } from "@/lib/config";

export function useDeleteTask() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id }: { id: string; column: ColumnId }) =>
      Actions.task.deleteTask(id),

    onMutate: async ({ id, column }) => {
      const queryKey = taskKeys.column(column);
      await qc.cancelQueries({ queryKey });
      const snapshot = qc.getQueryData(queryKey);

      qc.setQueryData<InfiniteData<PaginatedResponse<Task>>>(
        queryKey,
        (old) => {
          if (!old) return old;
          return {
            ...old,
            pages: old.pages.map((page) => ({
              ...page,
              data: page.data.filter((t) => t.id !== id),
              total: Math.max(0, page.total - 1),
            })),
          };
        },
      );

      return { snapshot, queryKey };
    },

    onError: (_err, _vars, ctx) => {
      if (ctx?.snapshot) qc.setQueryData(ctx.queryKey, ctx.snapshot);
    },

    onSettled: (_data, _err, variables) => {
      qc.invalidateQueries({ queryKey: taskKeys.column(variables.column) });
    },
  });
}
