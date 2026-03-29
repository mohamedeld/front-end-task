"use client";

import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import SearchIcon from "@mui/icons-material/Search";

export function SearchFormSkeleton() {
  return (
    <TextField
      disabled
      placeholder="Loading..."
      size="small"
      sx={{
        flex: 1,
        maxWidth: 480,
        "& .MuiOutlinedInput-root": {
          background: "rgba(255,255,255,0.04)",
        },
      }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon sx={{ fontSize: 18, color: "text.secondary" }} />
          </InputAdornment>
        ),
      }}
    />
  );
}
