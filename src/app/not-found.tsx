// app/not-found.tsx
"use client";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Suspense } from "react";

// Create a separate component that doesn't use search params
function NotFoundContent() {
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
          "radial-gradient(ellipse at 50% 0%, rgba(148,163,184,0.04) 0%, transparent 70%)",
      }}
    >
      {/* Large ghost number */}
      <Typography
        sx={{
          fontSize: "clamp(80px, 18vw, 140px)",
          fontWeight: 800,
          lineHeight: 1,
          letterSpacing: "-0.04em",
          background:
            "linear-gradient(180deg, rgba(248,250,252,0.12) 0%, rgba(148,163,184,0.04) 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          userSelect: "none",
          mb: -2,
        }}
      >
        404
      </Typography>

      <Typography
        variant="h5"
        sx={{
          fontWeight: 700,
          color: "rgba(248,250,252,0.9)",
          letterSpacing: "-0.02em",
        }}
      >
        Page not found
      </Typography>

      <Typography
        sx={{
          color: "rgba(148,163,184,0.7)",
          maxWidth: 340,
          lineHeight: 1.7,
          fontSize: "0.9rem",
        }}
      >
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </Typography>

      <Button
        href="/"
        sx={{
          mt: 1,
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(148,163,184,0.12)",
          color: "rgba(248,250,252,0.8)",
          backdropFilter: "blur(8px)",
          textTransform: "none",
          fontWeight: 600,
          px: 4,
          py: 1.2,
          borderRadius: 2,
          "&:hover": {
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(148,163,184,0.2)",
          },
        }}
      >
        Back to home
      </Button>
    </Box>
  );
}

export default function NotFoundPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <NotFoundContent />
    </Suspense>
  );
}
