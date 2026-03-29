import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";

import { Column, Task } from "@/types";
import TaskCard from "./TaskCard";
import EmptyState from "../molecules/EmptyState";
import React from "react";

interface ColumnContentProps {
  tasks: Task[];
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
  search: string;
  column: Column;
  onAdd: () => void;
  onTaskMount: (task: Task) => void;
}
export function ColumnContent({
  tasks,
  isLoading,
  isError,
  refetch,
  search,
  column,
  onAdd,
  onTaskMount,
}: ColumnContentProps) {
  return (
    <React.Fragment>
      {isLoading &&
        Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} height={100} sx={{ mb: 1 }} />
        ))}

      {isError && (
        <Box textAlign="center">
          <Typography color="error">Error</Typography>
          <Button onClick={refetch}>Retry</Button>
        </Box>
      )}

      {!isLoading && !isError && tasks.length === 0 && (
        <EmptyState search={search} column={column} onAdd={onAdd} />
      )}

      {tasks?.map((task, idx) =>
        task?.id ? (
          <TaskCard
            key={task.id}
            task={task}
            index={idx}
            onMount={onTaskMount}
          />
        ) : null,
      )}
    </React.Fragment>
  );
}
