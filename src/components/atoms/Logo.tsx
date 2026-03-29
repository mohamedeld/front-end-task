import Box from "@mui/material/Box";
import DashboardIcon from "@mui/icons-material/Dashboard";

interface IProps {
  logo?: React.ReactNode;
}
export const Logo = ({ logo }: IProps) => {
  return (
    <Box
      sx={{
        width: 36,
        height: 36,
        borderRadius: "10px",
        background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 16px rgba(99,102,241,0.4)",
      }}
    >
      {logo ?? <DashboardIcon sx={{ fontSize: 18, color: "#fff" }} />}
    </Box>
  );
};
