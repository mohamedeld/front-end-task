"use client";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import CircularProgress from "@mui/material/CircularProgress";
import { ColumnId, Task } from "@/types";
import { useTaskModal } from "@/hooks/useTaskModal";
import { COLUMNS } from "@/constants";

export function TaskModal() {
  const {
    closeModal,
    handleAddTag,
    handleSubmit,
    handleTagKeyDown,
    isLoading,
    mode,
    open,
    state,
    updateField,
  } = useTaskModal();

  return (
    <Dialog
      open={open}
      onClose={closeModal}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          background: "#12121a",
          border: "1px solid rgba(148,163,184,0.12)",
          borderRadius: 3,
        },
      }}
    >
      {/* Header */}
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          pb: 1,
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          {mode === "create" ? "✨ New Task" : "✏️ Edit Task"}
        </Typography>
        <IconButton
          size="small"
          onClick={closeModal}
          sx={{ color: "text.secondary" }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: "12px !important" }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
          {/* Title */}
          <TextField
            label="Title"
            value={state?.title}
            onChange={(e) => updateField("title", e.target.value)}
            error={!!state?.errors?.title}
            helperText={state?.errors?.title || `${state?.title.length}/100`}
            fullWidth
            autoFocus
            inputProps={{ maxLength: 100 }}
          />

          {/* Description */}
          <TextField
            label="Description"
            value={state?.description}
            onChange={(e) => updateField("description", e.target.value)}
            error={!!state?.errors?.description}
            helperText={
              state?.errors?.description || `${state?.description?.length}/500`
            }
            fullWidth
            multiline
            rows={3}
            inputProps={{ maxLength: 500 }}
          />

          <Box sx={{ display: "flex", gap: 2 }}>
            <FormControl fullWidth size="small">
              <InputLabel>Column</InputLabel>
              <Select
                value={state?.column}
                label="Column"
                onChange={(e) =>
                  updateField("column", e.target.value as ColumnId)
                }
              >
                {COLUMNS.map((col) => (
                  <MenuItem key={col.id} value={col.id}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <span>{col.icon}</span>
                      <span>{col.label}</span>
                    </Box>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth size="small">
              <InputLabel>Priority</InputLabel>
              <Select
                value={state?.priority}
                label="Priority"
                onChange={(e) =>
                  updateField("priority", e.target.value as Task["priority"])
                }
              >
                <MenuItem value="low">🟢 Low</MenuItem>
                <MenuItem value="medium">🟡 Medium</MenuItem>
                <MenuItem value="high">🔴 High</MenuItem>
              </Select>
            </FormControl>
          </Box>

          <Box>
            <TextField
              label="Add tag (press Enter)"
              value={state?.tagInput}
              onChange={(e) => updateField("tagInput", e.target.value)}
              onKeyDown={handleTagKeyDown}
              size="small"
              fullWidth
              disabled={state?.tags.length >= 5}
              helperText={
                state?.tags.length >= 5
                  ? "Max 5 tags reached"
                  : "Press Enter or click + to add"
              }
              InputProps={{
                endAdornment: (
                  <IconButton
                    size="small"
                    onClick={handleAddTag}
                    disabled={!state?.tagInput?.trim()}
                  >
                    <AddIcon fontSize="small" />
                  </IconButton>
                ),
              }}
            />
            {state?.tags?.length > 0 && (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, mt: 1 }}>
                {state?.tags.map((tag) => (
                  <Chip
                    key={tag}
                    label={`#${tag}`}
                    size="small"
                    onDelete={() =>
                      updateField(
                        "tags",
                        state?.tags?.filter((t) => t !== tag),
                      )
                    }
                    sx={{
                      bgcolor: "rgba(99,102,241,0.12)",
                      color: "#818cf8",
                      border: "1px solid rgba(99,102,241,0.2)",
                    }}
                  />
                ))}
              </Box>
            )}
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
        <Button
          onClick={closeModal}
          variant="text"
          color="inherit"
          sx={{ color: "text.secondary" }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={isLoading}
          startIcon={
            isLoading ? <CircularProgress size={16} color="inherit" /> : null
          }
          sx={{
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            px: 3,
            "&:hover": {
              background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
            },
          }}
        >
          {isLoading
            ? "Saving…"
            : mode === "create"
              ? "Create Task"
              : "Save Changes"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
