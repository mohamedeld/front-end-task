import React from "react";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";

import { Task } from "@/types";
import { timeAgo } from "@/utils";

interface ITaskContent {
  task: Task;
}
export const TaskContent = ({ task }: ITaskContent) => {
  return (
    <React.Fragment>
      <Typography
        variant="body2"
        sx={{
          fontWeight: 600,
          lineHeight: 1.4,
          mb: 0.75,
          color: "text.primary",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {task.title}
      </Typography>

      {task.description && (
        <Typography
          variant="caption"
          sx={{
            color: "text.secondary",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            lineHeight: 1.5,
            mb: 1,
          }}
        >
          {task.description}
        </Typography>
      )}

      {task.tags && task.tags.length > 0 && (
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mb: 1 }}>
          {task.tags.map((tag) => (
            <Chip
              key={tag}
              label={`#${tag}`}
              size="small"
              sx={{
                height: 18,
                fontSize: "0.6rem",
                bgcolor: "rgba(99,102,241,0.12)",
                color: "#818cf8",
                border: "1px solid rgba(99,102,241,0.2)",
              }}
            />
          ))}
        </Box>
      )}

      <Typography
        variant="caption"
        sx={{ color: "text.disabled", fontSize: "0.65rem" }}
      >
        Updated {timeAgo(task.updatedAt)}
      </Typography>
    </React.Fragment>
  );
};
