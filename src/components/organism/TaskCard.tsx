"use client";

import { memo, useEffect } from "react";
import { Draggable } from "@hello-pangea/dnd";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";

import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import { Task } from "@/types";
import { PRIORITY_COLORS } from "@/constants";
import { useTaskStore } from "@/store/useTaskStore";
import { DeleteTask, EditTask } from "../molecules";
import { TaskContent } from "./TaskContent";

interface TaskCardProps {
  task: Task;
  index: number;
  onMount: (task: Task) => void;
}

function TaskCard({ task, index, onMount }: TaskCardProps) {
  const { openEditModal } = useTaskStore();

  useEffect(() => {
    onMount(task);
  }, [task, onMount]);

  const priorityStyle = PRIORITY_COLORS[task.priority];

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <Card
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={snapshot.isDragging ? "task-card-dragging" : undefined}
          onClick={() => openEditModal(task)}
          sx={{
            mb: 1.5,
            cursor: "pointer",
            background: snapshot.isDragging
              ? "rgba(30,30,42,0.98)"
              : "rgba(18,18,26,0.8)",
            border: "1px solid",
            borderColor: snapshot.isDragging
              ? "rgba(99,102,241,0.5)"
              : "rgba(148,163,184,0.08)",
            transition: "all 0.15s ease",
            "&:hover": {
              borderColor: "rgba(148,163,184,0.18)",
              background: "rgba(22,22,32,0.95)",
              transform: "translateY(-1px)",
              boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
            },
            animation: "fadeInUp 0.2s ease",
          }}
        >
          <CardContent sx={{ p: "12px !important" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <Box
                {...provided.dragHandleProps}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  color: "text.disabled",
                  cursor: "grab",
                  "&:hover": { color: "text.secondary" },
                  "&:active": { cursor: "grabbing" },
                  mr: -0.5,
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <DragIndicatorIcon sx={{ fontSize: 16 }} />
              </Box>

              <Chip
                label={task.priority}
                size="small"
                sx={{
                  height: 20,
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  bgcolor: priorityStyle?.bg,
                  color: priorityStyle?.text,
                  border: `1px solid ${priorityStyle?.border}`,
                }}
              />

              <Box sx={{ flex: 1 }} />

              <Box
                className="task-actions"
                sx={{
                  display: "flex",
                  gap: 0.25,
                  opacity: 0,
                  transition: "opacity 0.15s",
                  ".MuiCard-root:hover &": { opacity: 1 },
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <EditTask task={task} />
                <DeleteTask task={task} />
              </Box>
            </Box>
            <TaskContent task={task} />
          </CardContent>
        </Card>
      )}
    </Draggable>
  );
}

export default TaskCard;
