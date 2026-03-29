"use client";

import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { useTaskStore } from "@/store/useTaskStore";
import { Task } from "@/types";

interface EditTaskProps {
  task: Task;
}
export const EditTask = ({ task }: EditTaskProps) => {
  const { openEditModal } = useTaskStore();

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    openEditModal(task);
  };
  return (
    <Tooltip title="Edit task" placement="top">
      <IconButton size="small" onClick={handleEdit} sx={{ p: 0.4 }}>
        <EditOutlinedIcon sx={{ fontSize: 14, color: "text.secondary" }} />
      </IconButton>
    </Tooltip>
  );
};
