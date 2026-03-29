"use client";
import { PaginatedResponse, Task } from "@/types";
import { Actions } from "@/lib/actions";
import { taskKeys } from "@/lib/config";
import {
  InfiniteData,
  QueryKey,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

export function useUpdateTask() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, ...payload }: Partial<Task> & { id: string }) =>
      Actions.task.updateTask(id, payload),

    onMutate: async (variables) => {
      await qc.cancelQueries({ queryKey: taskKeys.all });

      const snapshots = new Map<QueryKey, unknown>();
      qc.getQueriesData<InfiniteData<PaginatedResponse<Task>>>({
        queryKey: taskKeys.all,
      }).forEach(([key, data]) => {
        if (!data) return;
        snapshots.set(key, data);
        qc.setQueryData<InfiniteData<PaginatedResponse<Task>>>(key, (old) => {
          if (!old) return old;
          return {
            ...old,
            pages: old.pages.map((page) => ({
              ...page,
              data: page.data.map((t) =>
                t.id === variables.id
                  ? { ...t, ...variables, updatedAt: new Date().toISOString() }
                  : t,
              ),
            })),
          };
        });
      });

      return { snapshots };
    },

    onError: (_err, _vars, ctx) => {
      ctx?.snapshots.forEach((snapshot, key) => qc.setQueryData(key, snapshot));
    },

    onSettled: () => {
      qc.invalidateQueries({ queryKey: taskKeys.all });
    },
  });
}
