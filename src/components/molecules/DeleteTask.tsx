"use client";

import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

import { useDeleteTask } from "@/hooks";
import { Task } from "@/types";
interface DeleteTaskProps {
  task: Task;
}
export const DeleteTask = ({ task }: DeleteTaskProps) => {
  const deleteTask = useDeleteTask();

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`Delete "${task.title}"?`)) {
      deleteTask.mutate({ id: task.id, column: task.column });
    }
  };
  return (
    <Tooltip title="Delete task" placement="top">
      <IconButton
        size="small"
        onClick={handleDelete}
        disabled={deleteTask.isPending}
        sx={{ p: 0.4 }}
      >
        <DeleteOutlineIcon
          sx={{
            fontSize: 14,
            color: deleteTask.isPending ? "text.disabled" : "#ef4444",
          }}
        />
      </IconButton>
    </Tooltip>
  );
};
