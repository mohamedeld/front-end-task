"use client";
import { ColumnId, PaginatedResponse, Task } from "@/types";
import { Actions } from "@/lib/actions";
import { taskKeys } from "@/lib/config";
import {
  InfiniteData,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

export function useMoveTask() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      targetColumn,
    }: {
      id: string;
      targetColumn: ColumnId;
      sourceColumn: ColumnId;
      task: Task;
    }) => Actions.task.moveTask(id, targetColumn),

    onMutate: async ({ id, targetColumn, sourceColumn, task }) => {
      const sourceKey = taskKeys.column(sourceColumn);
      const targetKey = taskKeys.column(targetColumn);

      await qc.cancelQueries({ queryKey: sourceKey });
      await qc.cancelQueries({ queryKey: targetKey });

      const snapSource = qc.getQueryData(sourceKey);
      const snapTarget = qc.getQueryData(targetKey);

      // Remove from source
      qc.setQueryData<InfiniteData<PaginatedResponse<Task>>>(
        sourceKey,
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

      const movedTask: Task = {
        ...task,
        column: targetColumn,
        updatedAt: new Date().toISOString(),
      };
      qc.setQueryData<InfiniteData<PaginatedResponse<Task>>>(
        targetKey,
        (old) => {
          if (!old) return old;
          const [firstPage, ...rest] = old.pages;
          return {
            ...old,
            pages: [
              {
                ...firstPage,
                data: [movedTask, ...firstPage.data],
                total: firstPage.total + 1,
              },
              ...rest,
            ],
          };
        },
      );

      return { snapSource, snapTarget, sourceKey, targetKey };
    },

    onError: (_err, _vars, ctx) => {
      if (ctx?.snapSource) qc.setQueryData(ctx.sourceKey, ctx.snapSource);
      if (ctx?.snapTarget) qc.setQueryData(ctx.targetKey, ctx.snapTarget);
    },

    onSettled: (_data, _err, variables) => {
      qc.invalidateQueries({
        queryKey: taskKeys.column(variables.sourceColumn),
      });
      qc.invalidateQueries({
        queryKey: taskKeys.column(variables.targetColumn),
      });
    },
  });
}
