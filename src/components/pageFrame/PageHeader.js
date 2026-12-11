import { Box, Typography } from "@mui/material";
import { eyebrowSx, font } from "./styles";

export function PageHeader({ eyebrow, title, lede }) {
  return (
    <Box component="header" sx={{ maxWidth: 740, mb: { xs: 4, md: 5 } }}>
      {eyebrow && (
        <Typography component="p" sx={eyebrowSx}>
          {eyebrow}
        </Typography>
      )}
      <Typography
        component="h1"
        sx={{
          m: 0,
          mt: 1.25,
          color: "tertiary.main",
          fontFamily: font,
          fontWeight: 800,
          fontSize: { xs: "2.4rem", sm: "3rem", md: "3.6rem" },
          lineHeight: 0.98,
          letterSpacing: "-0.035em",
        }}
      >
        {title}
      </Typography>
      <Box
        sx={{
          width: 52,
          height: 3,
          mt: 2,
          borderRadius: 2,
          backgroundColor: "tertiary.main",
        }}
      />
      {lede && (
        <Typography
          component="p"
          sx={{
            m: 0,
            mt: 2,
            color: "text.body",
            fontFamily: font,
            fontWeight: 600,
            fontSize: { xs: "1.05rem", md: "1.18rem" },
            lineHeight: 1.6,
          }}
        >
          {lede}
        </Typography>
      )}
    </Box>
  );
}
