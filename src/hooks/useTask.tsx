"use client";

import { useCallback, useEffect, useRef } from "react";
import { ColumnId } from "@/types";
import { useColumnTasks } from "@/hooks";
import { useTaskStore } from "@/store/useTaskStore";

export const useTask = (columnId: ColumnId, search: string) => {
  const { setColumnTotal } = useTaskStore();
  const {
    data,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    isError,
    refetch,
  } = useColumnTasks(columnId, search);
  const tasks = data?.pages.flatMap((p) => p.data) ?? [];
  const total = data?.pages?.at(0)?.total ?? 0;

  useEffect(() => {
    setColumnTotal(columnId, total);
  }, [columnId, total, setColumnTotal]);

  const observerRef = useRef<IntersectionObserver | null>(null);

  const loadMoreRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (isFetchingNextPage) return;

      if (observerRef.current) observerRef.current.disconnect();
      if (!node || !hasNextPage) return;

      observerRef.current = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            fetchNextPage();
          }
        },
        { threshold: 0.1, rootMargin: "80px" },
      );

      observerRef.current.observe(node);
    },
    [isFetchingNextPage, hasNextPage, fetchNextPage],
  );

  return {
    tasks,
    total,
    isLoading,
    isError,
    refetch,
    loadMoreRef,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  };
};
