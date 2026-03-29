"use client";
import { CreateTaskPayload, PaginatedResponse, Task } from "@/types";
import { Actions } from "@/lib/actions";
import { taskKeys } from "@/lib/config";
import {
  InfiniteData,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

export function useCreateTask() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateTaskPayload) =>
      Actions.task.createTask(payload),

    onMutate: async (payload) => {
      const queryKey = taskKeys.column(payload.column);
      await qc.cancelQueries({ queryKey });
      const snapshot =
        qc.getQueryData<InfiniteData<PaginatedResponse<Task>>>(queryKey);

      const optimisticTask: Task = {
        ...payload,
        id: `temp-${Date.now()}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      qc.setQueryData<InfiniteData<PaginatedResponse<Task>>>(
        queryKey,
        (old) => {
          if (!old) return old;
          const [firstPage, ...rest] = old.pages;
          return {
            ...old,
            pages: [
              {
                ...firstPage,
                data: [optimisticTask, ...firstPage?.data],
                total: firstPage.total + 1,
              },
              ...rest,
            ],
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
