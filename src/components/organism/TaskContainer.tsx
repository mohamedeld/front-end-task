"use client";

import { DragDropContext } from "@hello-pangea/dnd";
import Box from "@mui/material/Box";
import { useTaskContainer } from "@/hooks/useTaskContainer";
import { COLUMNS } from "@/constants";
import { TaskColumn } from "./TaskColumn";

export function TaskContainer() {
  const { onDragEnd, registerTask, search } = useTaskContainer();

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Box
        sx={{
          display: "flex",
          gap: 2,
          height: "100%",
          overflowX: "auto",
          pb: 2,
          px: 3,
          scrollbarWidth: "thin",
          scrollbarColor: "rgba(148,163,184,0.2) transparent",
          "&::-webkit-scrollbar": { height: 6 },
          "&::-webkit-scrollbar-track": { background: "transparent" },
          "&::-webkit-scrollbar-thumb": {
            background: "rgba(148,163,184,0.2)",
            borderRadius: 3,
          },
        }}
      >
        {COLUMNS.map((column) => (
          <TaskColumn
            key={column.id}
            column={column}
            search={search}
            onTaskMount={registerTask}
          />
        ))}
      </Box>
    </DragDropContext>
  );
}
