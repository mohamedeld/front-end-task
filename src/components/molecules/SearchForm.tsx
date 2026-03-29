"use client";

import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import { useSearch } from "@/hooks/useSearch";
import { Suspense } from "react";

export const SearchForm = () => {
  const { handleClear, handleSearchChange, inputRef, search } = useSearch();

  return (
    <Suspense fallback={<div>Loading search...</div>}>
      <TextField
        inputRef={inputRef}
        placeholder="Search tasks by title or description..."
        defaultValue={search}
        onChange={handleSearchChange}
        size="small"
        sx={{
          flex: 1,
          maxWidth: 480,
          "& .MuiOutlinedInput-root": {
            background: "rgba(255,255,255,0.04)",
            "&:hover": { background: "rgba(255,255,255,0.06)" },
            "&.Mui-focused": { background: "rgba(255,255,255,0.06)" },
          },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ fontSize: 18, color: "text.secondary" }} />
            </InputAdornment>
          ),
          endAdornment: search ? (
            <InputAdornment position="end">
              <Tooltip title="Clear search">
                <IconButton size="small" onClick={handleClear} edge="end">
                  <ClearIcon sx={{ fontSize: 16 }} />
                </IconButton>
              </Tooltip>
            </InputAdornment>
          ) : null,
        }}
      />
    </Suspense>
  );
};
