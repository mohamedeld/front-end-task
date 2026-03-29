import Box from "@mui/material/Box";
import { Logo } from "../atoms";
import { HeaderContent } from "./HeaderContent";
import { SearchForm } from "./SearchForm";
import { SearchFormContainer } from "../organism";

export function Header() {
  return (
    <Box
      component="header"
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        px: 3,
        py: 2,
        borderBottom: "1px solid rgba(148,163,184,0.08)",
        background: "rgba(10,10,15,0.8)",
        backdropFilter: "blur(16px)",
        position: "sticky",
        top: 0,
        zIndex: 100,
        flexShrink: 0,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mr: 2 }}>
        <Logo />

        <HeaderContent />
      </Box>

      <Box sx={{ flex: 1 }} />
      <SearchFormContainer />
    </Box>
  );
}
