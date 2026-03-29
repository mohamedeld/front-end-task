"use client";

import { useCallback, useRef } from "react";
import { useMoveTask } from "./tasks";
import { useSearchParams } from "next/navigation";
import { ColumnId, Task } from "@/types";
import { DropResult } from "@hello-pangea/dnd";

export const useTaskContainer = () => {
  const moveTask = useMoveTask();
  const searchParams = useSearchParams();
  const search = searchParams?.get("search") ?? "";
  const taskRegistryRef = useRef<Map<string, Task>>(new Map());
  const registerTask = useCallback((task: Task) => {
    taskRegistryRef.current.set(task.id, task);
  }, []);

  const onDragEnd = useCallback(
    (result: DropResult) => {
      const { draggableId, source, destination } = result;

      if (!destination) return;
      if (
        source.droppableId === destination.droppableId &&
        source.index === destination.index
      )
        return;

      const sourceColumn = source.droppableId as ColumnId;
      const targetColumn = destination.droppableId as ColumnId;

      const task = taskRegistryRef.current.get(draggableId);
      if (!task) return;

      moveTask.mutate({ id: draggableId, targetColumn, sourceColumn, task });
    },
    [moveTask],
  );
  return {
    search,
    onDragEnd,
    registerTask,
  };
};
