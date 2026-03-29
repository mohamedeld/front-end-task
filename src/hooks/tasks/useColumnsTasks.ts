"use client";
import { ColumnId, PaginatedResponse, Task } from "@/types";
import { PAGE_SIZE } from "@/constants";
import { Actions } from "@/lib/actions";
import { taskKeys } from "@/lib/config";
import { useInfiniteQuery } from "@tanstack/react-query";

export function useColumnTasks(column: ColumnId, search: string) {
  return useInfiniteQuery<PaginatedResponse<Task>, Error>({
    queryKey: taskKeys.column(column, search),

    queryFn: ({ pageParam }) =>
      Actions.task.getTasks({
        column,

        page: (pageParam as number) / PAGE_SIZE + 1,
        limit: PAGE_SIZE,
        search: search || undefined,
      }),

    initialPageParam: 0,
    select: (data) => ({
      pages: data?.pages?.map((page) => ({
        ...page,
        data: page?.data,
      })),
      pageParams: data.pageParams,
    }),
    getNextPageParam: (lastPage) => {
      if (!lastPage.hasMore) return undefined;
      return (lastPage.page - 1) * lastPage.limit + lastPage.limit;
    },

    staleTime: 1000 * 30,
  });
}
