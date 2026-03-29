import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Column } from "@/types";

export default function EmptyState({
  search,
  column,
  onAdd,
}: {
  search: string;
  column: Column;
  onAdd: () => void;
}) {
  return (
    <Box textAlign="center" onClick={onAdd}>
      <Typography>{column.icon}</Typography>
      <Typography>{search ? "No matching tasks" : "No tasks yet"}</Typography>
    </Box>
  );
}
