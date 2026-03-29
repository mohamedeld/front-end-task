"use client";

import { Droppable } from "@hello-pangea/dnd";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Skeleton from "@mui/material/Skeleton";
import { Column, ColumnId, Task } from "@/types";
import { useTaskStore } from "@/store/useTaskStore";
import { ColumnHeader } from "../molecules";
import { ColumnContent } from "./ColumnContent";
import { useTask } from "@/hooks/useTask";
import AddIcon from "@mui/icons-material/Add";
import { AddTaskBtn } from "../atoms";

interface TaskColumnProps {
  column: Column;
  search: string;
  onTaskMount: (task: Task) => void;
}

export function TaskColumn({ column, search, onTaskMount }: TaskColumnProps) {
  const { openCreateModal } = useTaskStore();
  const {
    tasks,
    total,
    isLoading,
    isError,
    refetch,
    loadMoreRef,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useTask(column.id as ColumnId, search);

  const handleAdd = () => openCreateModal(column.id as ColumnId);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        width: 300,
        minWidth: 300,
        height: "100%",
        background: "rgba(255,255,255,0.02)",
        borderRadius: 2,
        border: "1px solid rgba(148,163,184,0.06)",
        overflow: "hidden",
      }}
    >
      <ColumnHeader
        column={column}
        total={total}
        isLoading={isLoading}
        onAdd={handleAdd}
      />

      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <Box
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`column-scroll ${snapshot.isDraggingOver ? "column-drop-active" : ""}`}
            sx={{
              flex: 1,
              overflowY: "auto",
              p: 1.5,
              transition: "background 0.2s ease, border-color 0.2s ease",
              borderRadius: snapshot.isDraggingOver ? 1.5 : 0,
            }}
          >
            <ColumnContent
              tasks={tasks}
              isLoading={isLoading}
              isError={isError}
              refetch={refetch}
              search={search}
              column={column}
              onAdd={handleAdd}
              onTaskMount={onTaskMount}
            />
            {provided.placeholder}

            <div ref={loadMoreRef} />

            {isFetchingNextPage && <Skeleton height={80} />}

            {hasNextPage && (
              <Button fullWidth onClick={() => fetchNextPage()}>
                Load more
              </Button>
            )}
          </Box>
        )}
      </Droppable>

      <AddTaskBtn columnId={column.id as ColumnId} />
    </Box>
  );
}
