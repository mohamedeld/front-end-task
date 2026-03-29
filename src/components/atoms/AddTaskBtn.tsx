"use client";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import AddIcon from "@mui/icons-material/Add";
import { useTaskStore } from "@/store/useTaskStore";
import { ColumnId } from "@/types";

export const AddTaskBtn = ({ columnId }: { columnId: ColumnId }) => {
  const { openCreateModal } = useTaskStore();
  const handleAdd = () => openCreateModal(columnId as ColumnId);

  return (
    <Box sx={{ p: 1.5, pt: 0.5 }}>
      <Button
        fullWidth
        onClick={handleAdd}
        startIcon={<AddIcon sx={{ fontSize: "16px !important" }} />}
        sx={{
          justifyContent: "center",
          alignItems: "center",
          background: "transparent",
          border: "1px dashed rgba(148,163,184,0.15)",
          borderRadius: 1.5,
          color: "rgba(148,163,184,0.5)",
          fontSize: "0.8rem",
          fontWeight: 500,
          textTransform: "none",
          py: 0.9,
          px: 1.5,
          transition: "all 0.2s ease",
          "&:hover": {
            background: "rgba(255,255,255,0.03)",
            border: "1px dashed rgba(148,163,184,0.35)",
            color: "rgba(148,163,184,0.85)",
          },
        }}
      >
        Add task
      </Button>
    </Box>
  );
};
