import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";
import AddIcon from "@mui/icons-material/Add";

import { Column } from "@/types";

export function ColumnHeader({
  column,
  total,
  isLoading,
  onAdd,
}: {
  column: Column;
  total: number;
  isLoading: boolean;
  onAdd: () => void;
}) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", px: 2, py: 1.5 }}>
      <Typography sx={{ flex: 1 }}>
        {column.icon} {column.label}
      </Typography>

      <Typography>{isLoading ? "…" : total}</Typography>

      <Tooltip title="Add task">
        <IconButton size="small" onClick={onAdd}>
          <AddIcon />
        </IconButton>
      </Tooltip>
    </Box>
  );
}
