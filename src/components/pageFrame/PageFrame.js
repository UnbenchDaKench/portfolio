import { Box } from "@mui/material";

export function PageFrame({ children }) {
  return (
    <Box
      component="main"
      sx={{
        width: "100%",
        maxWidth: 1120,
        mx: "auto",
        px: { xs: 2.5, sm: 4 },
        pt: { xs: "92px", md: "108px" },
        pb: { xs: 6, md: 8 },
        textAlign: "left",
        boxSizing: "border-box",
        minHeight: "calc(100vh - 160px)",
      }}
    >
      {children}
    </Box>
  );
}
