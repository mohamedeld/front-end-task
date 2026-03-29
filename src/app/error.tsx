"use client";

import { useEffect } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        gap: 3,
        px: 3,
        textAlign: "center",
        background:
          "radial-gradient(ellipse at 50% 0%, rgba(239,68,68,0.06) 0%, transparent 70%)",
      }}
    >
      {/* Glowing error badge */}
      <Box
        sx={{
          width: 72,
          height: 72,
          borderRadius: "50%",
          background: "rgba(239,68,68,0.1)",
          border: "1px solid rgba(239,68,68,0.25)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 32,
          boxShadow: "0 0 40px rgba(239,68,68,0.15)",
          mb: 1,
        }}
      >
        ⚠
      </Box>

      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          color: "rgba(248,250,252,0.95)",
          letterSpacing: "-0.02em",
        }}
      >
        Something went wrong
      </Typography>

      <Typography
        sx={{
          color: "rgba(148,163,184,0.8)",
          maxWidth: 380,
          lineHeight: 1.7,
          fontSize: "0.9rem",
        }}
      >
        {error.message ||
          "An unexpected error occurred. Our team has been notified."}
      </Typography>

      {error.digest && (
        <Typography
          sx={{
            fontFamily: "monospace",
            fontSize: "0.72rem",
            color: "rgba(148,163,184,0.4)",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(148,163,184,0.08)",
            borderRadius: 1,
            px: 1.5,
            py: 0.5,
          }}
        >
          ID: {error.digest}
        </Typography>
      )}

      <Box sx={{ display: "flex", gap: 1.5, mt: 1 }}>
        <Button
          onClick={reset}
          variant="contained"
          sx={{
            background: "rgba(239,68,68,0.15)",
            border: "1px solid rgba(239,68,68,0.3)",
            color: "rgba(252,165,165,0.9)",
            backdropFilter: "blur(8px)",
            textTransform: "none",
            fontWeight: 600,
            px: 3,
            "&:hover": {
              background: "rgba(239,68,68,0.25)",
              border: "1px solid rgba(239,68,68,0.5)",
            },
          }}
        >
          Try again
        </Button>

        <Button
          href="/"
          sx={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(148,163,184,0.1)",
            color: "rgba(148,163,184,0.8)",
            backdropFilter: "blur(8px)",
            textTransform: "none",
            fontWeight: 500,
            px: 3,
            "&:hover": {
              background: "rgba(255,255,255,0.07)",
            },
          }}
        >
          Go home
        </Button>
      </Box>
    </Box>
  );
}
