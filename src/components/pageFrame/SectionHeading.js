import { Box, Typography } from "@mui/material";
import { eyebrowSx, h2Sx } from "./styles";

export function SectionHeading({ eyebrow, title, action, id }) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", sm: "flex-end" },
        gap: 2,
        mb: 2.5,
        flexWrap: "wrap",
      }}
    >
      <Box>
        {eyebrow && (
          <Typography component="p" sx={eyebrowSx}>
            {eyebrow}
          </Typography>
        )}
        <Typography id={id} component="h2" sx={h2Sx}>
          {title}
        </Typography>
      </Box>
      {action}
    </Box>
  );
}
