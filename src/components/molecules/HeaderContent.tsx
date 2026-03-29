"use client";
import { useTaskStore } from "@/store/useTaskStore";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export const HeaderContent = () => {
  const { columnTotals } = useTaskStore();
  const total = Object?.values(columnTotals)?.reduce(
    (sum, count) => sum + count,
    0,
  );
  return (
    <Box>
      <Typography
        variant="h6"
        sx={{
          fontWeight: 800,
          lineHeight: 1.1,
          background: "linear-gradient(90deg, #f1f5f9, #94a3b8)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          letterSpacing: "-0.02em",
          textTransform: "uppercase",
        }}
      >
        Kanban Board
      </Typography>
      <Typography
        variant="caption"
        sx={{ color: "text.secondary", lineHeight: 1 }}
      >
        {total} {total === 1 ? "task" : "tasks"}
      </Typography>
    </Box>
  );
};
